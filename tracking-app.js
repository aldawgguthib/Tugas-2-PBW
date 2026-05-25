const { createApp } = Vue;

createApp({
  data() {
    return {
      // Data dari dataBahanAjar.js
      trackingData: { ...dataBahanAjar.tracking },
      paketList: [...dataBahanAjar.paket],
      ekspedisiList: [...dataBahanAjar.ekspedisiList],

      // Form state
      form: this.getEmptyForm(),
      selectedPaket: null,

      // SEARCH
      searchQuery: '',

      // UI state
      alert: {
        show: false,
        type: 'success',
        message: ''
      },

      showDeleteModal: false,
      itemToDelete: null,

      // Current year for DO number
      currentYear: new Date().getFullYear(),
      doSequence: 3,

      // Today's date
      today: new Date().toISOString().split('T')[0]
    };
  },

  computed: {
    // Total DO
    totalDO() {
      return Object.keys(this.trackingData).length;
    },

    // Count status
    statusCounts() {
      const counts = {};

      Object.values(this.trackingData).forEach(data => {
        counts[data.status] = (counts[data.status] || 0) + 1;
      });

      return counts;
    },

    // FILTER SEARCH
    filteredTrackingData() {
      // kalau search kosong
      if (!this.searchQuery) {
        return Object.entries(this.trackingData);
      }

      const query = this.searchQuery.toLowerCase();

      return Object.entries(this.trackingData).filter(([doNumber, data]) => {
        return (
          doNumber.toLowerCase().includes(query) ||
          data.nim.toLowerCase().includes(query) ||
          data.nama.toLowerCase().includes(query) ||
          data.ekspedisi.toLowerCase().includes(query) ||
          data.status.toLowerCase().includes(query)
        );
      });
    }
  },

  watch: {
    // Watch paket
    'form.paket'(newVal) {
      if (newVal) {
        const paket = this.paketList.find(p => p.id === newVal);

        if (paket) {
          console.log(`Paket dipilih: ${paket.nama}`);
        }
      }
    },

    // Watch total DO
    totalDO(newVal) {
      console.log(`Total Delivery Order: ${newVal}`);
    },

    // Watch NIM
    'form.nim'(newVal) {
      if (newVal && !/^[0-9]+$/.test(newVal)) {
        console.log('NIM harus angka!');
      }
    }
  },

  methods: {
    // Empty form
    getEmptyForm() {
      return {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: new Date().toISOString().split('T')[0],
        status: 'Sedang Diproses'
      };
    },

    // Generate DO Number
    generateDONumber() {
      const sequence = String(this.doSequence).padStart(3, '0');
      return `DO${this.currentYear}-${sequence}`;
    },

    // Paket change
    onPaketChange() {
      if (this.form.paket) {
        this.selectedPaket = this.paketList.find(
          p => p.id === this.form.paket
        );
      } else {
        this.selectedPaket = null;
      }
    },

    // Create DO
    createDeliveryOrder() {
      // Validation
      if (
        !this.form.nim ||
        !this.form.nama ||
        !this.form.ekspedisi ||
        !this.form.paket ||
        !this.form.tanggalKirim
      ) {
        this.showAlert(
          'error',
          'Mohon lengkapi semua field!'
        );
        return;
      }

      // Validate NIM
      if (!/^[0-9]+$/.test(this.form.nim)) {
        this.showAlert(
          'error',
          'NIM harus angka!'
        );
        return;
      }

      // Generate DO number
      const doNumber = this.generateDONumber();

      // Paket detail
      const paket = this.paketList.find(
        p => p.id === this.form.paket
      );

      // Create new DO
      const newDO = {
        nim: this.form.nim,
        nama: this.form.nama,
        status: 'Sedang Diproses',
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: this.form.tanggalKirim,
        paket: this.form.paket,
        total: paket.harga,

        perjalanan: [
          {
            waktu: this.getCurrentDateTime(),
            keterangan:
              'Pesanan dibuat dan sedang diproses'
          }
        ]
      };

      // Save
      this.trackingData[doNumber] = newDO;

      // Increment sequence
      this.doSequence++;

      // Alert
      this.showAlert(
        'success',
        `Delivery Order ${doNumber} berhasil dibuat!`
      );

      // Reset form
      this.resetForm();
    },

    // Reset form
    resetForm() {
      this.form = this.getEmptyForm();
      this.selectedPaket = null;
    },

    // Confirm delete
    confirmDelete(doNumber, data) {
      this.itemToDelete = {
        doNumber,
        data
      };

      this.showDeleteModal = true;
    },

    // Delete DO
    deleteDeliveryOrder() {
      const doNumber = this.itemToDelete.doNumber;

      delete this.trackingData[doNumber];

      this.showAlert(
        'success',
        `Delivery Order ${doNumber} berhasil dihapus!`
      );

      this.showDeleteModal = false;
      this.itemToDelete = null;
    },

    // Paket detail
    getPaketDetail(paketId) {
      return this.paketList.find(
        p => p.id === paketId
      );
    },

    // Status badge
    getStatusBadgeClass(status) {
      const statusMap = {
        'Sedang Diproses': 'status-badge',
        'Dalam Perjalanan': 'status-menipis',
        'Terkirim': 'status-aman',
        'Dibatalkan': 'status-kosong'
      };

      return statusMap[status] || 'status-badge';
    },

    // Status icon
    getStatusIcon(status) {
      const iconMap = {
        'Sedang Diproses': 'fas fa-clock',
        'Dalam Perjalanan': 'fas fa-shipping-fast',
        'Terkirim': 'fas fa-check-circle',
        'Dibatalkan': 'fas fa-times-circle'
      };

      return iconMap[status] || 'fas fa-info-circle';
    },

    // Format rupiah
    formatRupiah(number) {
      return new Intl.NumberFormat('id-ID')
        .format(number);
    },

    // Format date
    formatDate(dateString) {
      const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      };

      return new Date(dateString)
        .toLocaleDateString('id-ID', options);
    },

    // Current datetime
    getCurrentDateTime() {
      const now = new Date();

      const date = now
        .toISOString()
        .split('T')[0];

      const time = now
        .toTimeString()
        .split(' ')[0]
        .substring(0, 5);

      return `${date} ${time}`;
    },

    // Alert
    showAlert(type, message) {
      this.alert = {
        show: true,
        type,
        message
      };

      setTimeout(() => {
        this.alert.show = false;
      }, 5000);
    }
  },

  mounted() {
    console.log('Tracking App initialized');

    console.log(
      `Total Delivery Orders: ${this.totalDO}`
    );

    console.log(
      'Status breakdown:',
      this.statusCounts
    );

    // Set doSequence
    const existingDOs = Object.keys(
      this.trackingData
    );

    if (existingDOs.length > 0) {
      const lastDO =
        existingDOs[existingDOs.length - 1];

      const lastSequence = parseInt(
        lastDO.split('-')[1]
      );

      this.doSequence = lastSequence + 1;
    }
  }
}).mount('#app'); 