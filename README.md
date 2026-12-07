# Outsourcing Employee Attendance

A simple web app for recording the attendance of outsourcing (OS) employees by their placement site. Built with plain HTML, CSS, and JavaScript, with no frameworks or backend, so it runs directly in the browser.

> The app interface is in Indonesian. An Indonesian version of this README is available in [README.id.md](README.id.md).

## Features

- **Employee data**: ID, full name, and placement site (6 fictitious employees across 2 sites).
- **Clock in and clock out**: select an employee from the list, then press the attendance button. The date and time are recorded automatically from the device.
- **Attendance validation**:
  - Clocking in more than once on the same day is blocked.
  - Clocking out more than once on the same day is blocked.
  - Clocking out before clocking in is rejected.
- **History and summary**: shows name, site, date, clock-in time, and clock-out time, with filters by date and site plus a summary of record counts.
- **Responsive layout**: works on both desktop and mobile, with light and dark mode support.
- **Local storage**: attendance data is saved in the browser's `localStorage`, so it persists after a page reload.

## Tech Stack

| Part | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 (Flexbox, Grid, CSS Variables) |
| Logic | JavaScript (Vanilla) |
| Storage | Web Storage API (`localStorage`) |

## Project Structure

```
absensi-os/
├── index.html      # Page structure
├── style.css       # Styling and responsive layout
├── script.js       # Attendance logic, validation, and filters
├── README.md       # English documentation
└── README.id.md    # Indonesian documentation
```

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/<username>/absensi-os.git
   cd absensi-os
   ```
2. Open `index.html` directly in your browser, or run it with the **Live Server** extension in VS Code (right-click `index.html`, then choose *Open with Live Server*).

No dependencies need to be installed.

## Usage

1. Select an employee from the **Pilih karyawan** (Select employee) dropdown.
2. Press **Absen Masuk** (Clock In) when the employee arrives, and **Absen Pulang** (Clock Out) when they finish work.
3. View the results in the **Riwayat dan Rekap Absensi** (Attendance History and Summary) section, and use the date or site filters as needed.
4. The **Hapus Semua Riwayat** (Delete All History) button clears all data for demos. It requires two clicks to confirm.

## Customization

Employee and site data can be changed at the top of `script.js`:

```js
var EMP = [
  { id: "OS-001", nama: "Budi Santoso", site: "Site A - Gedung Pusat" },
  // add or edit employees here
];
var SITES = ["Site A - Gedung Pusat", "Site B - Pabrik Timur"];
```

Make sure the site names in `EMP` match those in `SITES` so the filter works correctly.

## Attendance Data Format

Each attendance record is stored in this format:

```json
{
  "id": "OS-001",
  "nama": "Budi Santoso",
  "site": "Site A - Gedung Pusat",
  "tgl": "2026-12-07",
  "masuk": "08:00:12",
  "pulang": "17:03:45"
}
```

## Limitations

- Data is stored only in the browser being used and is not connected to a database or server.
- Time is taken from the user's device clock, not from a server.

## Future Improvements

- Backend and database integration (for example, Node.js or Laravel with MySQL).
- Login for admins and employees.
- Export summaries to Excel or PDF.
- Location validation using geolocation.

## License

This project was created for a practical assignment and learning purposes. Feel free to use and modify it as needed.
