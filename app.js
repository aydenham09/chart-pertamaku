const hariLabels = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

// Data hasil agregasi dari basket_details.csv (15.000 baris, 20 Mei - 19 Juni 2019)
const dataPeriode = {
  semua: {
    judul: '20 Mei - 19 Juni 2019',
    tx: 15000,
    items: 32306,
    cust: 13871,
    hari: 31,
    perHariTx: [3175, 2732, 1469, 1023, 1667, 2207, 2727],
    perHariItems: [6840, 5948, 3214, 2242, 3518, 4712, 5832],
    harianLabel: [
      '20 Mei', '21 Mei', '22 Mei', '23 Mei', '24 Mei', '25 Mei', '26 Mei', '27 Mei', '28 Mei', '29 Mei', '30 Mei', '31 Mei',
      '1 Jun', '2 Jun', '3 Jun', '4 Jun', '5 Jun', '6 Jun', '7 Jun', '8 Jun', '9 Jun', '10 Jun', '11 Jun', '12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun', '19 Jun'
    ],
    harianTx: [
      518, 457, 276, 275, 611, 1162, 1578, 1617, 1213, 464, 346, 379,
      298, 270, 293, 289, 205, 187, 285, 348, 508, 474, 428, 289, 215, 392, 399, 371, 273, 345, 235
    ]
  },
  mei: {
    judul: '20 - 31 Mei 2019',
    tx: 8896,
    items: 19209,
    cust: 8318,
    hari: 12,
    perHariTx: [2135, 1670, 740, 621, 990, 1162, 1578],
    perHariItems: [4592, 3685, 1609, 1381, 2079, 2473, 3390],
    harianLabel: ['20 Mei', '21 Mei', '22 Mei', '23 Mei', '24 Mei', '25 Mei', '26 Mei', '27 Mei', '28 Mei', '29 Mei', '30 Mei', '31 Mei'],
    harianTx: [518, 457, 276, 275, 611, 1162, 1578, 1617, 1213, 464, 346, 379]
  },
  juni: {
    judul: '1 - 19 Juni 2019',
    tx: 6104,
    items: 13097,
    cust: 5759,
    hari: 19,
    perHariTx: [1040, 1062, 729, 402, 677, 1045, 1149],
    perHariItems: [2248, 2263, 1605, 861, 1439, 2239, 2442],
    harianLabel: [
      '1 Jun', '2 Jun', '3 Jun', '4 Jun', '5 Jun', '6 Jun', '7 Jun', '8 Jun', '9 Jun', '10 Jun',
      '11 Jun', '12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun', '19 Jun'
    ],
    harianTx: [298, 270, 293, 289, 205, 187, 285, 348, 508, 474, 428, 289, 215, 392, 399, 371, 273, 345, 235]
  }
};

// Data lama berlangganan dari customer_details.csv (20.000 baris)
const tenureLabels = ['< 2 Tahun', '2 - 3 Tahun', '4 - 5 Tahun', '>= 6 Tahun'];
const tenureData = [5849, 7668, 2627, 3856];

Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
Chart.defaults.color = '#656058';
Chart.defaults.plugins.tooltip.backgroundColor = '#1c2430';
Chart.defaults.plugins.tooltip.titleColor = '#fcfbf7';
Chart.defaults.plugins.tooltip.bodyColor = '#fcfbf7';
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 3;

function formatAngka(n) {
  return n.toLocaleString('id-ID');
}

const barChart = new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: hariLabels,
    datasets: [{
      label: 'Jumlah Transaksi',
      data: [],
      backgroundColor: '#c84630',
      borderRadius: 4,
      barPercentage: 0.66
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Jumlah Transaksi Berdasarkan Hari',
        color: '#1c2430',
        font: { family: "'Shippori Mincho', Georgia, serif", size: 14, weight: '600' },
        padding: { bottom: 12 }
      },
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const p = dataPeriode[periodeAktif];
            const items = p.perHariItems[ctx.dataIndex];
            return ' ' + formatAngka(ctx.parsed.y) + ' transaksi (' + formatAngka(items) + ' item)';
          }
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(28, 36, 48, 0.08)' },
        ticks: { callback: function (v) { return formatAngka(v); } }
      }
    }
  }
});

const pieChart = new Chart(document.getElementById('pieChart'), {
  type: 'pie',
  data: {
    labels: tenureLabels,
    datasets: [{
      data: tenureData,
      backgroundColor: ['#c84630', '#2b4c7e', '#58755a', '#c6923a'],
      borderColor: '#fcfbf7',
      borderWidth: 3,
      hoverOffset: 8
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Proporsi Lama Berlangganan Pelanggan',
        color: '#1c2430',
        font: { family: "'Shippori Mincho', Georgia, serif", size: 14, weight: '600' },
        padding: { bottom: 12 }
      },
      legend: {
        position: 'bottom',
        labels: { padding: 14 }
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const persen = ((ctx.parsed / 20000) * 100).toFixed(1).replace('.', ',');
            return ' ' + formatAngka(ctx.parsed) + ' pelanggan (' + persen + '%)';
          }
        }
      }
    }
  }
});

const lineChart = new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Transaksi Harian',
      data: [],
      borderColor: '#2b4c7e',
      backgroundColor: 'rgba(43, 76, 126, 0.1)',
      pointBackgroundColor: '#fcfbf7',
      pointBorderColor: '#2b4c7e',
      pointBorderWidth: 2,
      pointRadius: 3.5,
      pointHoverRadius: 6,
      borderWidth: 2.2,
      tension: 0.3,
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Tren Jumlah Transaksi Harian',
        color: '#1c2430',
        font: { family: "'Shippori Mincho', Georgia, serif", size: 14, weight: '600' },
        padding: { bottom: 12 }
      },
      legend: {
        position: 'bottom'
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            return ' ' + formatAngka(ctx.parsed.y) + ' transaksi';
          }
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(28, 36, 48, 0.08)' },
        ticks: { callback: function (v) { return formatAngka(v); } }
      }
    }
  }
});

let periodeAktif = 'semua';

function updateDashboard(periode) {
  periodeAktif = periode;
  const d = dataPeriode[periode];

  document.getElementById('stat-tx').textContent = formatAngka(d.tx);
  document.getElementById('stat-tx-sub').textContent = 'dalam ' + d.hari + ' hari (' + d.judul + ')';
  document.getElementById('stat-items').textContent = formatAngka(d.items);
  document.getElementById('stat-items-sub').textContent = 'rata-rata ' + (d.items / d.tx).toFixed(2).replace('.', ',') + ' item per transaksi';
  document.getElementById('stat-cust').textContent = formatAngka(d.cust);

  const idxMaxHari = d.perHariTx.indexOf(Math.max(...d.perHariTx));
  barChart.data.datasets[0].data = d.perHariTx;
  barChart.data.datasets[0].backgroundColor = d.perHariTx.map(function (_, i) {
    return i === idxMaxHari ? '#c84630' : 'rgba(200, 70, 48, 0.58)';
  });
  barChart.options.plugins.title.text = 'Jumlah Transaksi per Hari (' + d.judul + ')';
  barChart.update();

  document.getElementById('note-bar').textContent =
    'Hari paling ramai: ' + hariLabels[idxMaxHari] + ' dengan ' + formatAngka(d.perHariTx[idxMaxHari]) + ' transaksi.';

  const idxMaxTgl = d.harianTx.indexOf(Math.max(...d.harianTx));
  lineChart.data.labels = d.harianLabel;
  lineChart.data.datasets[0].data = d.harianTx;
  lineChart.options.plugins.title.text = 'Tren Jumlah Transaksi Harian (' + d.judul + ')';
  lineChart.update();

  document.getElementById('note-line').textContent =
    'Puncak transaksi terjadi pada ' + d.harianLabel[idxMaxTgl] + ' sebanyak ' + formatAngka(d.harianTx[idxMaxTgl]) + ' transaksi.';

  document.querySelectorAll('.btn-filter').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.periode === periode);
  });
}

document.querySelectorAll('.btn-filter').forEach(function (btn) {
  btn.addEventListener('click', function () {
    updateDashboard(btn.dataset.periode);
  });
});

updateDashboard('semua');
