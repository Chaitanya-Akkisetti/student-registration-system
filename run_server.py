import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def main():
    os.chdir(DIRECTORY)
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            url = f"http://localhost:{PORT}/index.html"
            print("=" * 70)
            print("   APEX INSTITUTE - STUDENT REGISTRATION SYSTEM (SRS) WEB SERVER")
            print("=" * 70)
            print(f"-> Serving project files at: {DIRECTORY}")
            print(f"-> Application URL: {url}")
            print("-> Press Ctrl+C to stop the server.")
            print("=" * 70)
            try:
                webbrowser.open(url)
            except Exception:
                pass
            httpd.serve_forever()
    except OSError as e:
        print(f"Port {PORT} is busy, attempting port 3001...")
        with socketserver.TCPServer(("", 3001), Handler) as httpd:
            url = f"http://localhost:3001/index.html"
            print(f"-> Application running at: {url}")
            httpd.serve_forever()

if __name__ == '__main__':
    main()
