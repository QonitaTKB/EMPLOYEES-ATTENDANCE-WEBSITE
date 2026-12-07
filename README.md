# Outsourcing Employee Attendance

A simple web app for recording the attendance of outsourcing (OS) employees by their placement site. Built with plain HTML, CSS, and JavaScript, with no frameworks or backend, so it runs directly in the browser.



## Features

- **Employee data**: ID, full name, and placement site (6 fictitious employees across 2 sites).
  <img width="569" height="386" alt="Cuplikan layar 2026-12-07 221819" src="https://github.com/user-attachments/assets/00983d68-0004-4406-baf6-b4f438b13295" />

- **Clock in and clock out**: select an employee from the list, then press the attendance button. The date and time are recorded automatically from the device.
<img width="386" height="390" alt="Cuplikan layar 2026-12-07 221836" src="https://github.com/user-attachments/assets/fb318ecd-14fb-4883-a515-3bccf64ecd5e" />
<img width="1920" height="1080" alt="Cuplikan layar 2026-12-07 141333" src="https://github.com/user-attachments/assets/4f5788d1-fcf8-41cf-8afb-e6ac1b5d2507" />


- **Attendance validation**:
  - Clocking in more than once on the same day is blocked.
  - Clocking out more than once on the same day is blocked.
<img width="381" height="474" alt="Cuplikan layar 2026-12-07 221909" src="https://github.com/user-attachments/assets/c562a8b5-ad23-41f2-8e63-ad2f1401e910" />

  - Clocking out before clocking in is rejected.
<img width="375" height="436" alt="Cuplikan layar 2026-12-07 222728" src="https://github.com/user-attachments/assets/ce40b96c-e53d-4196-a7e1-8d676d2dcb88" />


- **History and summary**: shows name, site, date, clock-in time, and clock-out time, with filters by date and site plus a summary of record counts.
  <img width="945" height="479" alt="Cuplikan layar 2026-12-07 222033" src="https://github.com/user-attachments/assets/443d2c87-5650-48b6-a48d-1fc28092b7b7" />   <img width="944" height="554" alt="Cuplikan layar 2026-12-07 222859" src="https://github.com/user-attachments/assets/39e915e1-d6f3-4124-b7c4-45f9b28a9599" />


- **Responsive layout**: works on both desktop and mobile, with light and dark mode support.
- **Local storage**: attendance data is saved in the browser's `localStorage`, so it persists after a page reload.
## Demo Video

https://github.com/user-attachments/assets/59b15bac-9d10-48f1-8da3-253661ece0e7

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
└── README.md       # English documentation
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
