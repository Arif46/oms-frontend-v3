<template>
  <section class="">
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
          <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-secondary text-bold-600">Assessment<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-primary"><router-link to="/hr/assessment/forms">Assessment Forms</router-link><i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">View Answers</span>
      </div>

      <div class="card" v-if="formData">
        <div class="card-header">
          <h5>{{ formData.title }} - Answers</h5>
          <small class="text-muted">Total Submissions: {{ pagination.totalRows }}</small>
        </div>
        <div class="card-body wait_me_list_data">
          <table class="table table-striped table-sm table-hover wait-me">
            <thead>
              <tr>
                <th>SL.</th>
                <th>Respondent</th>
                <th>Submitted At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <td>{{ index + pagination.slOffset + 1 }}</td>
                <td>
                  <span v-if="item.employee">{{ item.employee.first_name }} {{ item.employee.last_name }}</span>
                  <span v-else>{{ item.respondent_name }} ({{ item.respondent_email }})</span>
                </td>
                <td>{{ formatDate(item.submitted_at) }}</td>
                <td>
                  <button class="btn btn-sm btn-primary" @click="viewAnswer(item)">
                    <i class="fa fa-eye"></i> View
                  </button>
                </td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr>
                <td colspan="4" class="text-center">No answers found</td>
              </tr>
            </tbody>
          </table>
          <div class="mt-3">
            <b-pagination size="sm" v-model="pagination.currentPage" pills
              :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="getListData">
            </b-pagination>
          </div>
        </div>
      </div>

      <b-modal ref="answerModal" hide-footer size="lg">
        <template #modal-title>Answer Details</template>
        <div v-if="selectedAnswer">
          <div class="mb-3">
            <strong>Respondent:</strong> 
            <span v-if="selectedAnswer.employee">{{ selectedAnswer.employee.first_name }} {{ selectedAnswer.employee.last_name }}</span>
            <span v-else>{{ selectedAnswer.respondent_name }} ({{ selectedAnswer.respondent_email }})</span>
          </div>
          <div class="mb-3">
            <strong>Submitted:</strong> {{ formatDate(selectedAnswer.submitted_at) }}
          </div>
          <hr>
          <div v-for="(detail, index) in selectedAnswer.answer_details" :key="index" class="mb-3 p-3 border rounded">
            <strong>{{ detail.assessment_question.question_text }}</strong>
            <div class="mt-2">
              <span v-if="detail.assessment_question.question_type === 'short_answer'">
                {{ detail.answer_text || 'N/A' }}
              </span>
              <span v-else>
                <span class="badge badge-primary">{{ detail.weighted_value || 'N/A' }}</span>
              </span>
            </div>
          </div>
        </div>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination } from "bootstrap-vue";

export default {
  name: 'AssessmentAnswersList',
  components: {
    MainLayout,
    BPagination
  },
  data() {
    return {
      formData: null,
      listData: null,
      selectedAnswer: null,
      pagination: {
        currentPage: 1,
        perPage: 20,
        totalRows: 0,
        slOffset: 0
      }
    }
  },
  created() {
    this.setup_urls();
    this.loadFormData();
    this.getListData();
  },
  methods: {
    loadFormData: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_form_by_id"), { id: this.$route.params.form_id });
        this.formData = res.data.form;
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    getListData: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.wait_me_list_data');
        const params = { page: this.pagination.currentPage, per_page: this.pagination.perPage, form_id: this.$route.params.form_id };
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_answers_list"), params);
        this.listData = res.data.answers.data;
        this.pagination.currentPage = res.data.answers.current_page;
        this.pagination.totalRows = res.data.answers.total;
        this.pagination.slOffset = (res.data.answers.current_page - 1) * res.data.answers.per_page;
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      } finally {
        ref.wait_me('.wait_me_list_data', 'hide');
      }
    },
    viewAnswer: async function(item) {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_answer_by_id"), { id: item.id });
        this.selectedAnswer = res.data.answer;
        this.$refs.answerModal.show();
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    formatDate(date) {
      if (!date) return 'N/A';
      return new Date(date).toLocaleString();
    }
  }
}
</script>

