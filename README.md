# CloudKit

Unzip this directory and run `python3 -m http.server 8000` here, then visit http://localhost:8000 in a modern browser.

## Vercel
Push the extracted files to a Git repository with index.html at the root. Import the repository in Vercel, select Other, leave the build command empty, use the root as the output directory and deploy. No dependencies, environment variables, API keys or database are required.

## Working with CloudKit
- Ctrl+K searches tools. Stars and the selected color theme persist in browser storage.
- Only public DNS queries are sent to Google Public DNS. PTR expects a reverse DNS name. For internal names, use your organization's resolver separately.
- Large logs are read locally in 1 MiB chunks in a Web Worker. Prefer a file over pasting large amounts of text. Use plain UTF-8 files with LF or CRLF. Decompress archives first.
- The analyzer uses keyword matching and common HTTP status patterns. Review the original lines for context. Error takes precedence over warning on a single line. Counts cover all lines, scanning the first 65,536 characters of each. A keyword narrows the results before sampling. The report includes only the displayed sample of up to 200 rows per severity with up to 1,000 characters per row. Reports may contain sensitive data.
- Cron uses numeric five-field UTC schedules. It previews run times only. Check your target scheduler's time zone and dialect before use.
- The CIDR tool uses IPv4. Azure counts reserve the first four addresses and the last address. Service-specific constraints may also apply.

Inter font license is included in OFL.txt.
