#!/usr/bin/env python3
"""
LazyEOS Bridge — run this on the same machine as ETC EOS.
It receives cue data from the LazyEOS plugin via HTTP and sends
OSC UDP packets to EOS from this machine.

Usage:
    python3 lazyeos_bridge.py
    python3 lazyeos_bridge.py 38302      # custom port

Requires Python 3.6+ and no external packages.
"""

import json
import socket
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

BRIDGE_PORT = 38302


# ── OSC helpers ────────────────────────────────────────────────────────────

def _pad(b: bytes) -> bytes:
    l = len(b) % 4
    return b if l == 0 else b + b'\x00' * (4 - l)

def osc_str_msg(addr: str, arg: str) -> bytes:
    """Build an OSC message with a single string argument."""
    return _pad(addr.encode() + b'\x00') + b',s\x00\x00' + _pad(arg.encode() + b'\x00')

def osc_ping_msg() -> bytes:
    """Build a no-argument /eos/ping OSC message."""
    return _pad(b'/eos/ping\x00') + b',\x00\x00\x00'


# ── HTTP handler ───────────────────────────────────────────────────────────

class BridgeHandler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        print('[bridge] ' + fmt % args, flush=True)

    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def _send_json(self, code: int, data: dict):
        body = json.dumps(data).encode()
        self.send_response(code)
        self._cors()
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors()
        self.send_header('Content-Length', '0')
        self.end_headers()

    def do_GET(self):
        if self.path == '/ping':
            self._send_json(200, {'ok': True, 'service': 'lazyeos-bridge'})
        else:
            self._send_json(404, {'ok': False})

    def do_POST(self):
        length = int(self.headers.get('Content-Length', 0))
        try:
            body = json.loads(self.rfile.read(length))
        except Exception:
            self._send_json(400, {'ok': False, 'error': 'Invalid JSON'})
            return

        if self.path == '/test-ping':
            self._test_ping(body)
        elif self.path == '/program-eos':
            self._program_eos(body)
        else:
            self._send_json(404, {'ok': False})

    # ── Handlers ──────────────────────────────────────────────────────────

    def _test_ping(self, data: dict):
        ip = str(data.get('ip', '127.0.0.1'))
        port = int(data.get('port', 8000))
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.sendto(osc_ping_msg(), (ip, port))
            s.close()
            print(f'[bridge] Sent /eos/ping → {ip}:{port}', flush=True)
            self._send_json(200, {'ok': True, 'target': f'{ip}:{port}'})
        except Exception as e:
            self._send_json(200, {'ok': False, 'error': str(e)})

    def _program_eos(self, data: dict):
        ip        = str(data.get('ip', '127.0.0.1'))
        port      = int(data.get('port', 8000))
        cue_list  = int(data.get('cue_list', 1))
        eos_chan   = int(data.get('eos_chan', 101))
        start_cue = int(data.get('start_cue', 1))
        cue_step  = int(data.get('cue_step', 1))
        clear     = bool(data.get('clear_first', False))
        cues      = data.get('cues', [])

        target = (ip, port)
        cmd_addr = '/eos/user/1/newcmd'

        def send_cmd(cmd: str):
            pkt = osc_str_msg(cmd_addr, cmd)
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.sendto(pkt, target)
            s.close()
            print(f'[bridge] → {cmd[:80]}', flush=True)

        try:
            if clear and cues:
                last = start_cue + (len(cues) - 1) * cue_step
                send_cmd(f'Delete Cue {cue_list}/{start_cue} Thru {last}#')

            ch = str(eos_chan)
            for i, cue in enumerate(cues):
                n  = start_cue + i * cue_step
                xx = int(cue.get('xx', 0))
                yy = int(cue.get('yy', 0))
                zz = int(cue.get('zz', 0))
                label = str(cue.get('label', '') or cue.get('tag', '')).replace('"', "'")

                # Set Cue / Cue 2 / Cue 3 parameters on the disguise fixture
                send_cmd(f'Chan {ch} Cue {xx} Cue_2 {yy} Cue_3 {zz}#')
                send_cmd(f'Record Cue {cue_list}/{n}#')
                if label:
                    send_cmd(f'Cue {cue_list}/{n} Label "{label}"#')

            self._send_json(200, {'ok': True, 'programmed': len(cues)})
        except Exception as e:
            self._send_json(200, {'ok': False, 'error': str(e)})


# ── Entry point ────────────────────────────────────────────────────────────

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else BRIDGE_PORT
    print(f'LazyEOS Bridge starting on port {port}', flush=True)
    print(f'Open the LazyEOS plugin in a browser on THIS machine', flush=True)
    print(f'Ctrl+C to stop\n', flush=True)
    server = HTTPServer(('', port), BridgeHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nStopped.', flush=True)
