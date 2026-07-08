<template>
    <section>
      <main-layout>
        <!-- Breadcrumb -->
        <div class="breadcrumb-wrapper mb-2" style="margin-top:-.5rem;">
          <span class="text-dark text-bold-600 pl-3">HR </span>
          <i class="bx bxs-right-arrow-alt"></i>
          <span class="text-dark text-bold-600">Assessment </span>
          <i class="bx bxs-right-arrow-alt"></i>
          <span class="text-secondary">Assign Form View</span>
        </div>

        <!-- <pre>{{ viewData }}</pre> -->
  
        <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
          <div class="card-body">
  
            <div v-if="loading" class="text-center py-4">
              <i class="fa fa-spinner fa-spin"></i> Loading...
            </div>
  
            <div v-else>
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 class="mb-1">{{ viewData.form_title || 'N/A' }}</h5>
                  <div class="text-muted">
                    Period: <strong>{{ viewData.assessment_period ? dDate(viewData.assessment_period) : '-' }}</strong>
                    <!-- <span class="ml-3">
                      Assigned at: <strong>{{ viewData.assigned_at ? dDate(viewData.assigned_at) : '-' }}</strong>
                    </span> -->
                  </div>
                </div>
  
                <router-link to="/hr/assessment/employee-assign-list" class="btn btn-sm btn-secondary">
                  Back
                </router-link>
              </div>
  
              <div class="row">
                <!-- External -->
                <div class="col-md-6 mb-3">
                  <div class="card">
                    <div class="card-body">
                      <h6 class="mb-2">
                        Assign External Persons
                        <span class="badge badge-warning ml-2">{{ externalItems.length }}</span>
                      </h6>

                      <!-- {{  externalItems  }} -->
  
                      <div v-if="!externalItems.length" class="text-muted">No external persons</div>
  
                      <ul v-else class="list-group">
                        <li class="list-group-item" v-for="(x,i) in externalItems" :key="'ex'+i">
                          <i class="fa fa-envelope text-secondary"></i>
                          <span class="ml-2">{{ x.email }}</span>
                          <div>
                            <span class="badge badge-success mr-2" v-if="x.status== 'completed'">Submitted</span>
                            <span class="badge badge-secondary mr-2" v-else>Pending</span>

                            <button
                              v-if="x.status == 'completed' && x.answer_id"
                              class="btn btn-sm btn-primary"
                              @click="viewAnswer(x.answer_id)"
                            >
                              View
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
  
                <!-- Internal -->
                <div class="col-md-6 mb-3">
                  <div class="card">
                    <div class="card-body">
                      <h6 class="mb-2">
                        Assign Internal Employees
                        <span class="badge badge-primary ml-2">{{ internalItems.length }}</span>
                      </h6>
  
                      <div v-if="!internalItems.length" class="text-muted">No internal employees</div>
  
                      <ul v-else class="list-group">
                        <li class="list-group-item" v-for="(value,i) in internalItems" :key="'in'+i">
                          <div class="fw-semibold">
                            {{ value.name }}
                            <span class="badge badge-info ml-2" v-if="value.employee_code">
                              {{ value.employee_code }}
                            </span>
                          </div>
                          <small class="text-muted" v-if="value.email">
                            <i class="fa fa-envelope"></i> {{ value.email }}
                          </small>
                          <div>
                            <span class="badge badge-success mr-2" v-if="value.status== 'completed'">Submitted</span>
                            <span class="badge badge-secondary mr-2" v-else>Pending</span>

                            <button
                              v-if="value.status== 'completed' && value.answer_id"
                              class="btn btn-sm btn-primary"
                              @click="viewAnswer(value.answer_id)"
                            >
                              View
                            </button>
                          </div>
                        </li>
                      </ul>
  
                    </div>
                  </div>
                </div>
              </div>
  
            </div>
          </div>
        </div>
  
      </main-layout>
    </section>
  </template>
  
  <script>
  import MainLayout from "../../Partials/MainLayout.vue";
  
  export default {
    name: "AssignFormView",
    components: { MainLayout },
  
    data() {
      return {
        loading: false,
        viewData: {},
        externalItems: [],
        internalItems: [],
      };
    },
  
    created() {
      this.setup_urls();
    },
  
    mounted() {
      this.getViewData();
    },
  
    methods: {
      async getViewData() {
        let ref = this;
        let jq = ref.jq();
  
        this.loading = true;
  
        try {
          const assignment_hash = this.$route.params.id;
  
          const res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_assignment_view"), {
            id: assignment_hash,
          });
  
          this.viewData = res.data.assignment || {};
          this.externalItems = (res.data.items && res.data.items.external) ? res.data.items.external : [];
          this.internalItems = (res.data.items && res.data.items.internal) ? res.data.items.internal : [];
  
        } catch (error) {
          ref.alert(ref.err_msg(error), "error");
        } finally {
          this.loading = false;
        }
      },
      viewAnswer(answerId) {
        this.$router.push({
          name: "AssignFormAnswerView",
          params: { answer_id: answerId }
        });
      },
    }
  };
  </script>
  
  <style>
  table{
    background:#fff;
    border-radius:10px;
  }
  </style>
  