const { createApp } = Vue;

createApp({
  data() {
    return {
      // Data dari dataBahanAjar.js
      stok: [...dataBahanAjar.stok],
      upbjjList: [...dataBahanAjar.upbjjList],
      kategoriList: [...dataBahanAjar.kategoriList],
      
      // Form state
      form: this.getEmptyForm(),
      editMode: false,
      editId: null,
      
      // Filter state
      filter: {
        upbjj: '',
        kategori: '',
        sortBy: '',
        showLowStock: false,
        showEmptyStock: false
      },
      
      // UI state
      alert: {
        show: false,
        type: 'success',
        message: ''
      },
      showDeleteModal: false,
      itemToDelete: null,
      
      // Counter for ID
      nextId: 9
    };
  },
  
  computed: {
    // Computed: Filter dan sort data stok
    filteredStok() {
      let result = [...this.stok];
      
      // Filter by UT-Daerah
      if (this.filter.upbjj) {
        result = result.filter(item => item.upbjj === this.filter.upbjj);
      }
      
      // Filter by Kategori (dependent on upbjj)
      if (this.filter.kategori) {
        result = result.filter(item => item.kategori === this.filter.kategori);
      }
      
      // Filter low stock
      if (this.filter.showLowStock) {
        result = result.filter(item => item.qty < item.safety && item.qty > 0);
      }
      
      // Filter empty stock
      if (this.filter.showEmptyStock) {
        result = result.filter(item => item.qty === 0);
      }
      
      // Sort
      if (this.filter.sortBy) {
        const [field, order] = this.filter.sortBy.split('-');
        result.sort((a, b) => {
          let compareA = a[field];
          let compareB = b[field];
          
          // Handle string comparison
          if (typeof compareA === 'string') {
            compareA = compareA.toLowerCase();
            compareB = compareB.toLowerCase();
          }
          
          if (order === 'asc') {
            return compareA > compareB ? 1 : -1;
          } else {
            return compareA < compareB ? 1 : -1;
          }
        });
      }
      
      return result;
    },
    
    // Computed: Available kategori based on selected upbjj (dependent options)
    availableKategori() {
      if (!this.filter.upbjj) return [];
      
      const filtered = this.stok.filter(item => item.upbjj === this.filter.upbjj);
      const kategoris = [...new Set(filtered.map(item => item.kategori))];
      return kategoris;
    },
    
    // Computed: Statistics
    totalItems() {
      return this.stok.length;
    },
    
    lowStockCount() {
      return this.stok.filter(item => item.qty < item.safety && item.qty > 0).length;
    },
    
    emptyStockCount() {
      return this.stok.filter(item => item.qty === 0).length;
    }
  },
  
  watch: {
    // Watcher 1: Monitor filter changes
    'filter.upbjj'(newVal, oldVal) {
      if (newVal !== oldVal) {
        console.log(`Filter UT-Daerah berubah dari "${oldVal}" ke "${newVal}"`);
        // Reset kategori when upbjj changes
        if (oldVal !== '') {
          this.filter.kategori = '';
        }
      }
    },
    
    // Watcher 2: Monitor low stock items
    lowStockCount(newVal) {
      if (newVal > 0) {
        console.log(`Peringatan: Ada ${newVal} bahan ajar dengan stok menipis!`);
      }
    },
    
    // Watcher 3: Monitor empty stock items
    emptyStockCount(newVal) {
      if (newVal > 0) {
        console.log(`Peringatan: Ada ${newVal} bahan ajar dengan stok kosong!`);
      }
    },
    
    // Watcher 4: Monitor form qty changes
    'form.qty'(newVal) {
      if (newVal < this.form.safety) {
        console.log('Peringatan: Jumlah stok di bawah safety stock!');
      }
    }
  },
  
  methods: {
    // Get empty form
    getEmptyForm() {
      return {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: ''
      };
    },
    
    // Save bahan ajar (add or update)
    saveBahanAjar() {
      if (this.editMode) {
        // Update existing
        const index = this.stok.findIndex(item => item.id === this.editId);
        if (index !== -1) {
          this.stok[index] = {
            ...this.stok[index],
            ...this.form
          };
          this.showAlert('success', 'Bahan ajar berhasil diperbarui!');
        }
        this.editMode = false;
        this.editId = null;
      } else {
        // Add new
        // Validate kode is unique
        const exists = this.stok.find(item => item.kode === this.form.kode);
        if (exists) {
          this.showAlert('error', 'Kode mata kuliah sudah ada! Gunakan kode yang berbeda.');
          return;
        }
        
        const newItem = {
          id: this.nextId++,
          ...this.form
        };
        this.stok.push(newItem);
        this.showAlert('success', 'Bahan ajar baru berhasil ditambahkan!');
      }
      
      // Reset form
      this.form = this.getEmptyForm();
    },
    
    // Edit bahan ajar
    editBahanAjar(item) {
      this.editMode = true;
      this.editId = item.id;
      this.form = { ...item };
      
      // Scroll to form
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    // Cancel edit
    cancelEdit() {
      this.editMode = false;
      this.editId = null;
      this.form = this.getEmptyForm();
    },
    
    // Confirm delete
    confirmDelete(item) {
      this.itemToDelete = item;
      this.showDeleteModal = true;
    },
    
    // Delete bahan ajar
    deleteBahanAjar() {
      const index = this.stok.findIndex(item => item.id === this.itemToDelete.id);
      if (index !== -1) {
        this.stok.splice(index, 1);
        this.showAlert('success', `Bahan ajar "${this.itemToDelete.judul}" berhasil dihapus!`);
      }
      this.showDeleteModal = false;
      this.itemToDelete = null;
    },
    
    // Sort by column (alternative sort method)
    sortByColumn(field) {
      if (this.filter.sortBy === `${field}-asc`) {
        this.filter.sortBy = `${field}-desc`;
      } else {
        this.filter.sortBy = `${field}-asc`;
      }
    },
    
    // On upbjj change (for dependent options)
    onUpbjjChange() {
      // Kategori will be reset by watcher
      console.log('UT-Daerah dipilih, memuat kategori yang tersedia...');
    },
    
    // Reset filter
    resetFilter() {
      this.filter = {
        upbjj: '',
        kategori: '',
        sortBy: '',
        showLowStock: false,
        showEmptyStock: false
      };
      this.showAlert('info', 'Filter berhasil direset');
    },
    
    // Get status class
    getStatusClass(item) {
      if (item.qty === 0) return 'status-kosong';
      if (item.qty < item.safety) return 'status-menipis';
      return 'status-aman';
    },
    
    // Get status text
    getStatusText(item) {
      if (item.qty === 0) return 'Kosong';
      if (item.qty < item.safety) return 'Menipis';
      return 'Aman';
    },
    
    // Get status icon
    getStatusIcon(item) {
      if (item.qty === 0) return 'fas fa-times-circle';
      if (item.qty < item.safety) return 'fas fa-exclamation-circle';
      return 'fas fa-check-circle';
    },
    
    // Format rupiah
    formatRupiah(number) {
      return new Intl.NumberFormat('id-ID').format(number);
    },
    
    // Show alert
    showAlert(type, message) {
      this.alert = {
        show: true,
        type: type,
        message: message
      };
      
      setTimeout(() => {
        this.alert.show = false;
      }, 5000);
    }
  },
  
  mounted() {
    console.log('Stok App initialized');
    console.log(`Total bahan ajar: ${this.totalItems}`);
    console.log(`Stok menipis: ${this.lowStockCount}`);
    console.log(`Stok kosong: ${this.emptyStockCount}`);
  }
}).mount('#app'); 