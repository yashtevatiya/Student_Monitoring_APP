function showSection(section) {
  document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
  document.getElementById(section).style.display = 'block';
}

// Bus Tracking (Google Maps)
function initMap() {
  fetch('/api/bus/live?busId=1')
    .then(res => res.json())
    .then(data => {
      const busLocation = { lat: data.lat || 28.8386, lng: data.lng || 78.7733 };
      const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 14,
        center: busLocation,
      });
      const marker = new google.maps.Marker({
        position: busLocation,
        map: map,
        title: "School Bus",
      });
    });
}

// SOS Feature
function sendSOS() {
  fetch('/api/notify/sos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentId: '12345', message: 'SOS triggered!' })
  });
  alert("SOS sent to school authorities!");
}

// Library Barcode Scanner
function startBarcodeScanner() {
  Quagga.init({
    inputStream: {
      name: "Live",
      type: "LiveStream",
      target: document.querySelector('#barcodeScanner')
    },
    decoder: {
      readers: ["code_128_reader"]
    }
  }, function(err) {
    if (err) return;
    Quagga.start();
  });
  Quagga.onDetected(data => {
    document.getElementById('bookInfo').innerText = `Book Barcode: ${data.codeResult.code}`;
    // Fetch book info from backend
    fetch('/api/library/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ barcode: data.codeResult.code })
    })
    .then(res => res.json())
    .then(book => {
      if (book) {
        document.getElementById('bookInfo').innerText += `\nTitle: ${book.title}\nAuthor: ${book.author}`;
      }
    });
  });
}

// Analytics Dashboard
function renderAnalyticsChart() {
  fetch('/api/dashboard/metrics')
    .then(res => res.json())
    .then(data => {
      const ctx = document.getElementById('analyticsChart').getContext('2d');
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Attendance', 'Library'],
          datasets: [{
            label: 'Student Metrics',
            data: [data.attendanceCount, data.libraryCount],
            backgroundColor: ['#4caf50', '#2196f3']
          }]
        }
      });
    });
}

window.onload = function() {
  initMap();
  startBarcodeScanner();
  renderAnalyticsChart();
};
