# Tiny static server for tests: python3 tests/serve.py 8765
import http.server, socketserver, sys, os, functools
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
H = functools.partial(http.server.SimpleHTTPRequestHandler)
H.log_message = lambda *a: None
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', port), H) as s: s.serve_forever()
