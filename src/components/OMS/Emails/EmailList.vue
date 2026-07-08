<template>
  <section>
    <main-layout>
      <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600">Settings <i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-dark">Email Templates</span>
      </div>

      <div class="card" style="background:#EFEFEF;padding:20px">
        <div class="row align-items-center justify-content-between mb-4">
          <div class="col-lg-9 col-md-8 col-sm-12">
            <div class="d-flex flex-column flex-md-row align-items-center gap-5">
              <h5 class="mb-0 text-gradient fw-bold text-dark">
                <i class="fa fa-envelope mr-1 text-primary"></i> Email Template List
              </h5>
            </div>
          </div>
          <div class="col-lg-3 col-md-4 col-sm-12 text-md-right text-left mt-3 mt-md-0">
            <button
              class="btn btn-label-secondary btn-sm px-4 shadow-sm w-100 w-md-auto"
              @click="go_to('/email/email-list/add-edit')"
            >
              <i class="fa fa-plus mr-1"></i> Add New
            </button>
          </div>
        </div>

        <!-- Quick stats / filters -->
        <!-- <div class="row mb-3">
          <div class="col-md-6 col-sm-12 text-md-right">
            <div class="d-inline-flex">
              <input
                type="text"
                v-model.trim="filters.q"
                class="form-control form-control-sm mr-2"
                placeholder="Search name / subject"
                @keyup.enter="searchData"
              />
              <select class="form-control form-control-sm mr-2" v-model="filters.status" @change="searchData">
                <option :value="''">All</option>
                <option :value="1">Active</option>
                <option :value="0">Inactive</option>
              </select>
              <input
                type="number"
                class="form-control form-control-sm"
                v-model.number="filters.company_id"
                placeholder="Company ID"
                @keyup.enter="searchData"
              />
            </div>
          </div>
        </div> -->

        <div class="table-responsive">
          <table class="table table-hover table-bordered wait-me">
            <thead class="table-light">
              <tr>
                <th width="2%">SL#</th>
                <th class="text-center">Template Name</th>
                <th class="text-center">Subject</th>
                <!-- <th class="text-center">Company</th> -->
                <!-- <th class="text-center">Parts</th> -->
                <th class="text-center">Status</th>
                <th class="text-center">Actions</th>
              </tr>
            </thead>

            <tbody class="table-border-bottom-0 d-font-size">
              <tr v-for="(item, index) in listData" :key="item.id" v-if="listData && listData.length">
                <td class="align-middle">
                  {{ index + pagination.slOffset }}
                </td>

                <td class="align-middle text-center">
                  <span>{{ item.temp_name }}</span>
                </td>

                <td class="align-middle text-center">
                  <span :title="item.subject">{{ item.subject }}</span>
                </td>

                <!-- <td class="align-middle text-center">
                  <span>{{ item.company_id }}</span>
                </td> -->

                <!-- <td class="align-middle text-center">
                  <span class="badge badge-light">
                    {{ (item.details ? item.details.length : 0) }}
                  </span>
                </td> -->

                <td class="align-middle text-center">
                  <span :class="statusBadge(item.status)">{{ item.status == 1 ? 'Active' : 'Inactive' }}</span>
                </td>

                <td class="align-middle text-center">
                  <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                    <template #button-content>
                      <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                    </template>

                    <b-dropdown-item
                      title="Details"
                      href="javascript:void(0)"
                      @click="go_to_details(item)"
                    >
                      <i class="fa fa-eye mr-50 text-info"></i> Details
                    </b-dropdown-item>

                    <b-dropdown-item
                      title="Edit"
                      href="javascript:void(0)"
                      @click="go_to_edit(item)"
                    >
                      <i class="fa fa-edit mr-50 text-primary"></i> Edit
                    </b-dropdown-item>

                    <b-dropdown-item
                      title="Delete"
                      href="javascript:void(0)"
                      @click="delete_template(item)"
                    >
                      <i class="fa fa-trash text-danger mr-50"></i> Delete
                    </b-dropdown-item>
                  </b-dropdown>
                </td>
              </tr>

              <tr v-else>
                <td colspan="7" class="text-center text-muted py-3">No data available</td>
              </tr>
            </tbody>
          </table>

          <b-pagination
            class="mt-1 mr-1"
            size="sm"
            align="right"
            v-model="pagination.currentPage"
            pills
            :per-page="pagination.perPage"
            :total-rows="pagination.totalRows"
            @input="searchData"
          />
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from "sweetalert2";

export default {
  name: "EmailTemplateList",
  metaInfo: {
    titleTemplate: "%s | Email Templates",
  },
  components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
  },
  data() {
    return {
      listData: null,
      total_active: 0,
      total_inactive: 0,
      filters: {
        q: "",
        status: "",
        company_id: null,
      },
    };
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.fetchEmailTemplates();
  },
  watch: {
    // If you want live filter:
    // 'filters.status': 'searchData'
  },
  methods: {
    statusBadge(s) {
      return s == 1 ? "badge badge-success" : "badge badge-danger";
    },

    async fetchEmailTemplates() {
      const ref = this;
      const jq = ref.jq();

      try {
        ref.wait_me(".wait-me");
        const params = {
          page: this.pagination.currentPage,
          per_page: this.pagination.perPage || 15,
          q: this.filters.q || undefined,
          status: this.filters.status !== "" ? this.filters.status : undefined,
          company_id: this.filters.company_id || undefined,
        };

        const res = await jq.get(
          ref.apiUrl("api/v1/client/ajax/email_templates_with_pagination"),
          params
        );

        // Expecting:
        // res.data.templates.data => array
        // res.data.counts => { active, inactive }
        this.listData = (res.data.templates && res.data.templates.data) || [];

        this.total_active = (res.data.counts && res.data.counts.active) || 0;
        this.total_inactive = (res.data.counts && res.data.counts.inactive) || 0;

        this.paginationData(res.data.templates);
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait-me", "hide");
      }
    },

    searchData() {
      // reset to first page when filtering
      this.pagination.currentPage = 1;
      this.fetchEmailTemplates();
    },

    go_to_edit(row) {
      const hashed_id = this.hash_id(row.id);
      this.$router.push(`/email/email-list/add-edit/${hashed_id}`);
    },

    go_to_details(row) {
      const hashed_id = this.hash_id(row.id);
      this.$router.push(`/email/email-detail/${hashed_id}`);
    },

    delete_template(item) {
      Swal.fire({
        title: "Are you sure?",
        text: `You are about to delete the template "${item.temp_name}". This action cannot be undone!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
      }).then((result) => {
        if (result.isConfirmed) {
          this.submit_delete(item);
        }
      });
    },

    async submit_delete(item) {
      const ref = this;
      const jq = ref.jq();
      const url = ref.apiUrl("api/v1/client/ajax/delete_email_template");

      try {
        ref.wait_me(".wait-me");
        const res = await jq.post(url, { template_id: item.id });
        Swal.fire("Deleted!", res.msg || "Template deleted.", "success");
        ref.fetchEmailTemplates();
      } catch (e) {
        Swal.fire("Error!", ref.err_msg(e), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
  },
};
</script>

<style scoped>
.card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.05);
  padding: 24px;
}
.card-header {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
}
.breadcrumb-wrapper {
  background-color: #f8f9fa;
  padding: 10px 16px;
  border-radius: 6px;
}
.table {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}
.badge {
  font-size: 12px;
}
.table th, .table td {
  vertical-align: middle !important;
}
.btn-label-secondary {
  background-color: #7367f0;
  color: white;
  border-radius: 5px;
  padding: 5px 12px;
}
.text-gradient {
  background: linear-gradient(45deg, #7367f0, #9c27b0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
