// Network Monitoring Dashboard JavaScript
// This script handles data updates and chart rendering

// Sample server data
const servers = [
    { name: 'Primary Server', status: 'online', responseTime: '12ms' },
    { name: 'Backup Server', status: 'online', responseTime: '18ms' },
    { name: 'Database Server', status: 'warning', responseTime: '45ms' },
    { name: 'CDN Server', status: 'online', responseTime: '8ms' },
    { name: 'Mail Server', status: 'offline', responseTime: 'N/A' }
];

// Initialize the dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateServerTable();
    updateMetrics();
    drawCharts();
    
    // Set up auto-refresh every 5 seconds
    setInterval(updateMetrics, 5000);
    setInterval(updateServerTable, 5000);
});

// Update server table with current data
function updateServerTable() {
    const tableBody = document.getElementById('server-table-body');
    tableBody.innerHTML = '';
    
    servers.forEach(server => {
        const row = document.createElement('tr');
        const currentTime = new Date().toLocaleTimeString();
        
        row.innerHTML = `
            <td>${server.name}</td>
            <td><span class="status-badge ${server.status}">${server.status}</span></td>
            <td>${server.responseTime}</td>
            <td>${currentTime}</td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Update network metrics with simulated data
function updateMetrics() {
    // Simulate random network data
    const latency = Math.floor(Math.random() * 50) + 10;
    const bandwidth = Math.floor(Math.random() * 100) + 50;
    const packetLoss = (Math.random() * 2).toFixed(2);
    const connections = Math.floor(Math.random() * 500) + 100;
    
    // Update DOM elements
    document.getElementById('latency').textContent = latency + ' ms';
    document.getElementById('bandwidth').textContent = bandwidth + ' Mbps';
    document.getElementById('packet-loss').textContent = packetLoss + '%';
    document.getElementById('connections').textContent = connections;
    document.getElementById('last-updated').textContent = new Date().toLocaleTimeString();
    
    // Update network status based on latency
    const statusElement = document.getElementById('network-status');
    if (latency > 40) {
        statusElement.textContent = 'Degraded';
        statusElement.className = 'status-indicator offline';
    } else {
        statusElement.textContent = 'Online';
        statusElement.className = 'status-indicator online';
    }
}

// Draw simple charts using canvas
function drawCharts() {
    drawTrafficChart();
    drawLatencyChart();
}

// Draw network traffic chart
function drawTrafficChart() {
    const canvas = document.getElementById('traffic-chart');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 200;
    
    // Generate sample data
    const data = [];
    for (let i = 0; i < 12; i++) {
        data.push(Math.floor(Math.random() * 100) + 20);
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw chart
    const barWidth = canvas.width / data.length - 10;
    const maxVal = Math.max(...data);
    
    data.forEach((value, index) => {
        const barHeight = (value / maxVal) * (canvas.height - 40);
        const x = index * (barWidth + 10) + 5;
        const y = canvas.height - barHeight - 20;
        
        // Draw bar
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height - 20);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Draw value label
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(value + ' MB', x + barWidth / 2, y - 5);
    });
}

// Draw latency history chart
function drawLatencyChart() {
    const canvas = document.getElementById('latency-chart');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 200;
    
    // Generate sample data
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push(Math.floor(Math.random() * 40) + 10);
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw chart
    const pointSpacing = canvas.width / (data.length - 1);
    const maxVal = Math.max(...data);
    
    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    
    data.forEach((value, index) => {
        const x = index * pointSpacing;
        const y = canvas.height - (value / maxVal) * (canvas.height - 40) - 20;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    data.forEach((value, index) => {
        const x = index * pointSpacing;
        const y = canvas.height - (value / maxVal) * (canvas.height - 40) - 20;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#764ba2';
        ctx.fill();
        
        // Draw value label
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(value + 'ms', x, y - 10);
    });
}

// Handle window resize to redraw charts
window.addEventListener('resize', function() {
    drawCharts();
});
