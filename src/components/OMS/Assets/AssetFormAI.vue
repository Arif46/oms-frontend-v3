<template>
  <section class="asset-ai-page">
    <div class="container py-4">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
            <!-- Card Header -->
            <div class="card-header bg-gradient-primary text-white p-4 border-0">
              <div class="d-flex align-items-center">
                <div class="avatar avatar-md bg-white bg-opacity-25 rounded-3 me-3">
                  <i class="bx bx-scan fs-4 text-white"></i>
                </div>
                <div>
                  <h4 class="mb-0 fw-bold">Invoice OCR → Asset Autofill</h4>
                  <p class="text-white-50 small mb-0 mt-1">
                    Upload an invoice to automatically extract asset information
                  </p>
                </div>
              </div>
            </div>

            <div class="card-body p-4">
              <!-- Upload Section -->
              <div class="upload-area border rounded-4 p-5 text-center mb-4" 
                   @dragover.prevent 
                   @drop.prevent="handleDrop"
                   :class="{ 'drag-over': isDragging }">
                <div class="avatar avatar-xl bg-gradient-primary text-white rounded-3 mx-auto mb-3">
                  <i class="bx bx-upload fs-1"></i>
                </div>
                <h5 class="fw-semibold mb-2">Upload Invoice</h5>
                <p class="text-muted small mb-3">Drag & drop or click to select</p>
                <input 
                  type="file" 
                  accept="image/*,application/pdf" 
                  @change="onFileChange" 
                  class="d-none"
                  ref="fileInput"
                />
                <button class="btn btn-primary btn-sm px-4 py-2 rounded-3" @click="$refs.fileInput.click()">
                  <i class="bx bx-cloud-upload me-2"></i>Choose File
                </button>
                <p v-if="file" class="mt-2 small text-primary">
                  <i class="bx bx-file me-1"></i>{{ file.name }}
                </p>
              </div>

              <!-- Action Button -->
              <div class="text-center mb-4">
                <button 
                  class="btn btn-primary px-5 py-2 rounded-3 shadow-sm" 
                  :disabled="!file || loading" 
                  @click="upload"
                >
                  <i class="bx bx-scan me-2"></i>
                  {{ loading ? 'Processing...' : 'Extract Data' }}
                </button>
              </div>

              <!-- Raw Text (Debug) -->
              <div v-if="resp && resp.raw_text" class="border rounded-4 p-4 mb-4 bg-light">
                <details>
                  <summary class="cursor-pointer fw-semibold">
                    <i class="bx bx-code-alt me-2"></i>Show raw OCR text
                  </summary>
                  <pre class="whitespace-pre-wrap text-sm mt-3 p-3 bg-white rounded-3">{{ resp.raw_text }}</pre>
                </details>
              </div>

              <!-- Parsed Fields -->
              <div v-if="resp && resp.ok" class="row g-4">
                <div class="col-md-6">
                  <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 border-0">
                      <h6 class="mb-0 fw-semibold">
                        <i class="bx bx-receipt text-primary me-2"></i>Invoice Header
                      </h6>
                    </div>
                    <div class="card-body">
                      <div class="mb-3">
                        <label class="text-muted small mb-1">Vendor</label>
                        <input v-model="form.vendor_name" :class="inputClass('vendor_name')" class="form-control border-0 bg-light" />
                      </div>
                      <div class="mb-3">
                        <label class="text-muted small mb-1">Invoice No</label>
                        <input v-model="form.invoice_no" :class="inputClass('invoice_no')" class="form-control border-0 bg-light" />
                      </div>
                      <div class="mb-3">
                        <label class="text-muted small mb-1">Invoice Date</label>
                        <input v-model="form.invoice_date" :class="inputClass('invoice_date')" class="form-control border-0 bg-light" />
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="card border-0 shadow-sm rounded-4 h-100">
                    <div class="card-header bg-white py-3 border-0">
                      <h6 class="mb-0 fw-semibold">
                        <i class="bx bx-calculator text-primary me-2"></i>Totals
                      </h6>
                    </div>
                    <div class="card-body">
                      <div class="mb-3">
                        <label class="text-muted small mb-1">Total Amount</label>
                        <input v-model.number="form.total_amount" :class="inputClass('total_amount')" class="form-control border-0 bg-light" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Items -->
                <div class="col-12" v-if="items.length">
                  <div class="card border-0 shadow-sm rounded-4">
                    <div class="card-header bg-white py-3 border-0 d-flex justify-content-between align-items-center">
                      <h6 class="mb-0 fw-semibold">
                        <i class="bx bx-list-ul text-primary me-2"></i>Line Items
                      </h6>
                      <button class="btn btn-outline-primary btn-sm rounded-3" @click="addItem">
                        <i class="bx bx-plus me-1"></i>Add Item
                      </button>
                    </div>
                    <div class="card-body p-0">
                      <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                          <thead class="bg-light">
                            <tr>
                              <th class="ps-4">Description</th>
                              <th class="text-end">Unit Price</th>
                              <th class="text-end pe-4">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="(it, idx) in items" :key="idx">
                              <td class="ps-4">
                                <input v-model="it.description" class="form-control border-0 bg-light" placeholder="Description" />
                              </td>
                              <td class="text-end">
                                <input v-model.number="it.unit_price" class="form-control border-0 bg-light text-end" placeholder="0.00" />
                              </td>
                              <td class="text-end pe-4">
                                <input v-model.number="it.amount" class="form-control border-0 bg-light text-end" placeholder="0.00" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Error -->
              <div v-if="error" class="alert alert-danger rounded-3 mt-4">
                <i class="bx bx-error-circle me-2"></i>{{ error }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";

export default {
  name: "AssetFormAI",
  data() {
    return {
      apiBase: "http://127.0.0.1:8000",
      file: null,
      loading: false,
      saving: false,
      savedMsg: "",
      error: "",
      isDragging: false,
      resp: null,
      form: {
        vendor_name: "",
        invoice_no: "",
        invoice_date: "",
        due_date: "",
        po_no: "",
        currency: "",
        subtotal: null,
        tax: null,
        total_amount: null,
      },
      confidence: {},
      items: [],
    };
  },
  methods: {
    onFileChange(e) {
      this.error = "";
      this.resp = null;
      this.file = (e.target.files && e.target.files[0]) || null;
    },
    handleDrop(e) {
      this.isDragging = false;
      this.error = "";
      this.resp = null;
      this.file = (e.dataTransfer.files && e.dataTransfer.files[0]) || null;
    },
    async upload() {
      if (!this.file) return;
      this.loading = true; 
      this.error = ""; 
      this.savedMsg = "";
      try {
        const fd = new FormData();
        fd.append("invoice", this.file);
        const { data } = await axios.post(`${this.apiBase}/api/parse-invoice`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        this.resp = data;
        if (!(data && data.ok)) throw new Error((data && data.error) || "Parsing failed");

        const f = this.form;
        f.vendor_name = data.vendor_name || "";
        f.invoice_no = data.invoice_no || "";
        f.invoice_date = data.invoice_date || "";
        f.due_date = data.due_date || "";
        f.po_no = data.po_no || "";
        f.currency = data.currency || "";
        f.subtotal = data.subtotal || null;
        f.tax = data.tax || null;
        f.total_amount = data.total_amount || null;

        this.confidence = data.confidence || {};
        this.items = (data.items || []).map(x => ({ ...x }));
      } catch (e) {
        this.error = (e && e.message) || String(e);
      } finally {
        this.loading = false;
      }
    },
    inputClass(field) {
      const conf = (this.confidence && this.confidence[field]) || 1;
      return [
        "form-control border-0 bg-light",
        conf < 0.5 ? "border-danger bg-danger bg-opacity-10" : "",
      ].join(" ");
    },
    addItem() {
      this.items.push({ description: "", unit_price: null, amount: null });
    },
  },
};
</script>

<style scoped>
.asset-ai-page {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Gradient Background */
.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.text-white-50 {
  color: rgba(255, 255, 255, 0.7) !important;
}

/* Avatar */
.avatar {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-md {
  width: 50px;
  height: 50px;
}

.avatar-xl {
  width: 80px;
  height: 80px;
}

/* Upload Area */
.upload-area {
  background-color: #f8f9fa;
  border: 2px dashed #dee2e6;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover {
  border-color: #667eea;
  background-color: rgba(102, 126, 234, 0.05);
}

.upload-area.drag-over {
  border-color: #667eea;
  background-color: rgba(102, 126, 234, 0.1);
  transform: scale(1.02);
}

/* Button Styles */
.btn {
  font-weight: 500;
  transition: all 0.2s;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.btn-outline-primary {
  border: 1px solid #667eea;
  color: #667eea;
}

.btn-outline-primary:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.2);
}

/* Form Controls */
.form-control {
  border-radius: 10px;
  transition: all 0.2s;
}

.form-control.bg-light {
  background-color: #f8f9fa;
}

.form-control:focus {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
  background-color: #fff;
}

/* Card */
.card {
  border-radius: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

/* Table */
.table th {
  font-weight: 600;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6c757d;
  border-bottom-width: 1px;
  padding: 1rem 0.75rem;
  white-space: nowrap;
}

.table td {
  padding: 0.75rem;
  vertical-align: middle;
}

/* Alert */
.alert-danger {
  background-color: rgba(220, 53, 69, 0.1);
  border: none;
  color: #dc3545;
}
</style>