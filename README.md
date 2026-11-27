# SalesPulse CRM – Sales Dashboard

**Project:** UX-CRM-003 – CRM UI/UX: Sales Dashboard

A responsive, interactive CRM sales dashboard built with plain HTML, CSS and JavaScript, with Chart.js for charts. It helps a sales team monitor revenue, track team performance, forecast sales, manage the pipeline and export reports.

**Live demo:** https://YOURUSERNAME.github.io/REPO-NAME/

## Features

- **Dashboard Overview** – KPI cards, revenue trend, sales by rep, revenue distribution and pipeline summary
- **Revenue Analytics** – revenue trends and monthly comparison charts
- **Team Performance** – sales vs target chart and leaderboard with progress bars
- **Sales Forecasting** – actual vs forecast line chart (forecast shown as a dashed line)
- **Sales Pipeline** – add new deals with a validated form, search deals, and move deals through the stages (Qualified, Proposal, Negotiation, Won)
- **Product Performance** – product revenue and units sold charts with a performance table
- **Customer Analytics** – customer growth line chart and customer segments chart
- **Reports & Export** – create reports and export each one as CSV, Excel (.xlsx) or PDF
- **Responsive design** – works on desktop, laptop, tablet and mobile, with a slide-in sidebar on small screens
- **Feedback messages** after actions, and hover effects on buttons and rows

## Technologies

- HTML5
- CSS3 (CSS variables, Grid, Flexbox, media queries)
- JavaScript (no framework)
- Chart.js (charts)
- SheetJS (Excel export)
- jsPDF and jsPDF-AutoTable (PDF export)

## Project structure

sales-dashboard/
- index.html – page structure for all screens
- styles.css – colour variables, layout and responsive rules
- app.js – sample data, navigation, charts, deal form and report export
- assets/ – images and icons folder
- README.md – project documentation

## Colour palette

- Primary orange: #FF6B35
- Secondary blue: #1A73E8
- Accent green: #10B981
- Warning yellow: #FACC15
- Background: #F3F4F6
- Cards: #FFFFFF
- Text: #1F2937
- Secondary text: #6B7280
- Borders: #E5E7EB

## How to run locally

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also double-click `index.html` to open it in a browser. An internet connection is needed because the chart, Excel, PDF and font libraries load online.

## How to use

- Use the **sidebar** to switch between screens.
- On **Sales Pipeline**, fill in the form and click **Add deal**. Click **Move to next stage** to progress a deal.
- On **Reports & Export**, enter a name, choose the data, and click **Add report**. Then click **CSV**, **Excel** or **PDF** to download it.

## How to publish with GitHub Pages

1. Push all files to a public GitHub repository (`index.html` must be in the root folder).
2. Go to **Settings, then Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute or two, your site is live at https://YOURUSERNAME.github.io/REPO-NAME/

## Notes

- All data is sample data for demonstration. There is no backend, database or login.
- Deals and reports added in the browser reset when the page is refreshed.
- Created for the UX-CRM-003 internship task.

## Author

Yuthika
