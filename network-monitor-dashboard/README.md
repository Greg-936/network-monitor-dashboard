# Network Monitoring Dashboard

A simple, beginner-friendly frontend project for monitoring network status and metrics.

## Project Structure

```
network-monitor-dashboard/
├── index.html      # Main HTML structure
├── styles.css      # Styling and layout
├── script.js       # JavaScript functionality
└── README.md       # Project documentation
```

## Features

- **Real-time Status Overview**: Shows network status, uptime, and last update time
- **Network Metrics**: Displays latency, bandwidth, packet loss, and active connections
- **Visual Charts**: Simple canvas-based charts for network traffic and latency history
- **Server Status Table**: Lists multiple servers with their current status and response times
- **Auto-refresh**: Metrics update automatically every 5 seconds
- **Responsive Design**: Works on desktop and mobile devices

## How to Use

1. Open `index.html` in a web browser
2. The dashboard will display simulated network data
3. Metrics automatically refresh every 5 seconds
4. Charts redraw on window resize

## Customization

### Adding Real Data
To connect to a real API, modify the `updateMetrics()` and `updateServerTable()` functions in `script.js`:

```javascript
// Example: Fetch data from an API
async function updateMetrics() {
    const response = await fetch('your-api-endpoint');
    const data = await response.json();
    
    document.getElementById('latency').textContent = data.latency + ' ms';
    // ... update other metrics
}
```

### Changing Refresh Rate
Modify the interval in the `DOMContentLoaded` event:

```javascript
// Change 5000 to your desired interval in milliseconds
setInterval(updateMetrics, 5000);
```

### Styling
All styles are in `styles.css`. You can customize:
- Colors and gradients
- Card layouts
- Chart styles
- Responsive breakpoints

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Flexbox, Grid, and responsive design
- **JavaScript (Vanilla)**: DOM manipulation and canvas drawing
- **Canvas API**: Simple chart rendering

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

- Connect to real network monitoring APIs
- Add alert notifications for threshold breaches
- Implement historical data storage
- Add more chart types
- Include configuration panel for custom thresholds

## License

Free to use for educational and personal projects.
