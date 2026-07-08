<template>
    <section>
      <main-layout>
  
        <div class="breadcrumb-wrapper mb-2" style="margin-top:-.5rem;">
          <span class="text-dark text-bold-600 pl-3">HR </span>
          <i class="bx bxs-right-arrow-alt"></i>
          <span class="text-dark text-bold-600">Assessment </span>
          <i class="bx bxs-right-arrow-alt"></i>
          <span class="text-secondary">Submitted Answer View</span>
        </div>
  
        <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
          <div class="card-body">
  
            <div v-if="loading" class="text-center py-4">
              <i class="fa fa-spinner fa-spin"></i> Loading...
            </div>
  
            <div v-else>
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 class="mb-1">{{ form.title }}</h5>
                  <div class="text-muted">
                    Submitted at: <strong>{{ answer.submitted_at ? dDate(answer.submitted_at) : '-' }}</strong>
                    <span class="ml-3" v-if="answer.respondent_email">
                      Assign Person Email: <strong>{{ answer.respondent_email }}</strong>
                    </span>
                    <span class="ml-3">
                      Employee Name: <strong>{{ employeeName }}</strong>
                    </span>
                  </div>
                </div>
  
                <button class="btn btn-sm btn-secondary" @click="$router.back()">
                  Back
                </button>
              </div>
  
              <div class="card mb-3" v-for="(q, index) in questions" :key="q.id">
                <div class="card-body">
                  <div class="mb-2">
                    <strong>{{ index + 1 }}. {{ q.question_text }}</strong>
                    <!-- <span class="badge badge-info ml-2">{{ q.question_type }}</span> -->
                  </div>
  
                  <div v-if="q.question_type === 'short_answer'">
                    <div class="p-2 bg-white border rounded">
                      {{ q.answer_text || 'No answer' }}
                    </div>
                  </div>
  
                  <div v-else>
                    <div class="p-2 bg-white border rounded">
                      Rating: <strong>{{ q.weighted_value || '-' }}</strong>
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
    name: "AssignFormAnswerView",
    components: { MainLayout },
  
    data() {
      return {
        loading: false,
        employeeName: "",
        form: {},
        answer: {},
        questions: []
      };
    },
  
    created() {
      this.setup_urls();
    },
  
    mounted() {
      this.loadAnswer();
      this.employeeName = (this.$route.query.employeeName || "").toString();
    },
  
    methods: {
      async loadAnswer() {
        let ref = this;
        let jq = ref.jq();
  
        this.loading = true;
        try {
          const res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_assignment_answer_view"), {
            answer_id: this.$route.params.answer_id
          });
  
          this.form = res.data.form || {};
          this.answer = res.data.answer || {};
          this.questions = res.data.questions || [];
  
        } catch (e) {
          ref.alert(ref.err_msg(e), "error");
          this.$router.back();
        } finally {
          this.loading = false;
        }
      }
    }
  };
  </script>
  