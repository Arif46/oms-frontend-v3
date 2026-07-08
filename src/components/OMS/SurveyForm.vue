<template>
  <home-center-layout>
    <div class="w-px-500 mx-auto mt-4 survey_feedback_wait">
      <div class="row mb-4">
          <div v-if="logo_url" class="col text-center">
              <!-- Logo -->
              <!-- <div class="avatar avatar-lg m-auto"> -->
              <div>
                <!-- <img :src="logo_url" alt="Company Logo" class="rounded-circle"> -->
                <img :src="logo_url" alt="Company Logo" style="width: 124px;">
              </div>
              <!-- /Logo -->
          </div>
        </div>
            <!-- Logo -->
            <!-- <div class="app-brand">
              <span class="app-brand-link gap-2 mb-2">
                <span class="app-brand-logo demo">
                  <svg width="26px" height="26px" viewBox="0 0 26 26" version="1.1" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink">
                    <title>icon</title>
                    <defs>
                      <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
                        <stop stop-color="#5A8DEE" offset="0%"></stop>
                        <stop stop-color="#699AF9" offset="100%"></stop>
                      </linearGradient>
                      <linearGradient x1="0%" y1="0%" x2="100%" y2="100%" id="linearGradient-2">
                        <stop stop-color="#FDAC41" offset="0%"></stop>
                        <stop stop-color="#E38100" offset="100%"></stop>
                      </linearGradient>
                    </defs>
                    <g id="Pages" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                      <g id="Login---V2" transform="translate(-667.000000, -290.000000)">
                        <g id="Login" transform="translate(519.000000, 244.000000)">
                          <g id="Logo" transform="translate(148.000000, 42.000000)">
                            <g id="icon" transform="translate(0.000000, 4.000000)">
                              <path
                                d="M13.8863636,4.72727273 C18.9447899,4.72727273 23.0454545,8.82793741 23.0454545,13.8863636 C23.0454545,18.9447899 18.9447899,23.0454545 13.8863636,23.0454545 C8.82793741,23.0454545 4.72727273,18.9447899 4.72727273,13.8863636 C4.72727273,13.5423509 4.74623858,13.2027679 4.78318172,12.8686032 L8.54810407,12.8689442 C8.48567157,13.19852 8.45300462,13.5386269 8.45300462,13.8863636 C8.45300462,16.887125 10.8856023,19.3197227 13.8863636,19.3197227 C16.887125,19.3197227 19.3197227,16.887125 19.3197227,13.8863636 C19.3197227,10.8856023 16.887125,8.45300462 13.8863636,8.45300462 C13.5386269,8.45300462 13.19852,8.48567157 12.8689442,8.54810407 L12.8686032,4.78318172 C13.2027679,4.74623858 13.5423509,4.72727273 13.8863636,4.72727273 Z"
                                id="Combined-Shape" fill="#4880EA"></path>
                              <path
                                d="M13.5909091,1.77272727 C20.4442608,1.77272727 26,7.19618701 26,13.8863636 C26,20.5765403 20.4442608,26 13.5909091,26 C6.73755742,26 1.18181818,20.5765403 1.18181818,13.8863636 C1.18181818,13.540626 1.19665566,13.1982714 1.22574292,12.8598734 L6.30410592,12.859962 C6.25499466,13.1951893 6.22958398,13.5378796 6.22958398,13.8863636 C6.22958398,17.8551125 9.52536149,21.0724191 13.5909091,21.0724191 C17.6564567,21.0724191 20.9522342,17.8551125 20.9522342,13.8863636 C20.9522342,9.91761479 17.6564567,6.70030817 13.5909091,6.70030817 C13.2336969,6.70030817 12.8824272,6.72514561 12.5388136,6.77314791 L12.5392575,1.81561642 C12.8859498,1.78721495 13.2366963,1.77272727 13.5909091,1.77272727 Z"
                                id="Combined-Shape2" fill="url(#linearGradient-1)"></path>
                              <rect id="Rectangle" fill="url(#linearGradient-2)" x="0" y="0" width="7.68181818"
                                height="7.68181818"></rect>
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </svg>
                </span>
                <span class="app-brand-text demo h3 mb-0 fw-bold">OMS</span>
              </span>
            </div> -->
            <!-- /Logo -->
            <h4 class="mb-5 text-center">Welcome <span>{{ lead_name }}</span>!</h4>
            <p class="mb-4">Please give your feedback</p>

            <!-- <div class="table-responsive text-nowrap load">
              <table class="table table-borderless">
                <thead>
                  <tr>
                    <th width="70%">Title</th>
                    <th width="10%">Weight</th>
                    <th width="20%" class="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="surveyInvitation && surveyInvitation.company_survey && !surveyDetails.length">
                    <td class="text-center text-danger" colspan="6">Found no survey data</td>
                  </tr>
                  <tr v-else v-for="(item, index) in surveyDetails" :key="index">
                    <td width="70%">
                      <span class="text-body fw-semibold" v-html="item.title"></span>
                    </td>
                    <td width="10%">
                      <span class="text-body fw-semibold" v-html="item.weight"></span>
                    </td>
                    <td width="20%" class="text-center">
                      <input :type="item.weight ? 'number' : 'text'" class="form-control" v-model="item.weight" placeholder="Enter weight" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div> -->
            <div class="row survey_feedback_wait">
              <div class="col" v-if="surveyDetails.length">
                <div class="row mb-4" v-for="(item, index) in surveyDetails" :key="index">
                  <div class="col">
                      <div class="row">
                        <div class="col">
                          <p class="text-body fw-semibold pb-0 mb-0" v-html="item.title"></p>
                        </div>
                      </div>
                      
                      <div class="row mt-2">
                        <div class="col" v-if="item.type == 'number'">
                          <span v-for="(weight, w_index) in getWeightArray(item.weight)" :key="w_index">
                            <!-- <button class="btn btn-sm-squre mr-1" :class="checkMarkedItem1(item, index, w_index) ? 'btn-secondary' : 'btn-transparent'" v-html="weight" @click="markNumber(item, weight, index, w_index,)"></button> -->
                            <!-- <button class="btn btn-sm-squre mr-1" :class="checkMarkedItem(item, index, w_index) ? 'btn-secondary' : 'btn-transparent'" @click="markNumber(item, weight, index, w_index,)">
                              <i class="fa fa-star-o" aria-hidden="true"></i>
                            </button> -->
                              <i class="fa fa-star font-size-18 mr-2 hand" v-if="checkMarkedItem(item, index, w_index)" :class="weight <= w_index+1 ? 'text-primary' : ''" @click="markNumber(item, weight, index, w_index)"></i>
                              <i class="fa fa-star-o font-size-18 mr-2 hand" v-else @click="markNumber(item, weight, index, w_index)"></i>
                          </span>
                          <input type="hidden" class="form-control" v-model="item.survey_details_response" placeholder="Enter Comment" />
                          <p class="text-danger mb-0 pb-0" v-if="feedBackSumitted && item.responseEmpty">Please answer this question</p>
                        </div>
                        <div class="col" v-else>

                          <b-form-group>
                            <b-form-radio v-model="item.get_suggestion" value="yes" inline>
                              <strong>Yes</strong>
                            </b-form-radio>
                            <b-form-radio v-model="item.get_suggestion" value="no" inline>
                              <strong>No</strong>
                            </b-form-radio>
                          </b-form-group>

                          <textarea v-if="item.get_suggestion=='yes'" type="text" @keypress="markChecked()" class="form-control" style="height: 50px; width: 100%;" v-model="item.survey_details_response" placeholder="Enter your suggestion" ></textarea>

                          <span
                            class="text-danger"
                            v-if="feedBackSumitted && item.responseEmpty && item.get_suggestion=='yes'"
                          >
                            Please answer this question
                          </span>

                        </div>
                      </div>
                  </div>
                </div>
              </div>
              <div v-else class="col">
                <p>Found no survey data</p>
              </div>
            </div>
            <div class="row" v-if="surveyDetails.length">
              <div class="col">
                <button v-if="!surveyCompleted" type="button" class="btn btn-label-secondary d-grid w-100 mb-5" style="background-color: #61431C !important;" v-on:click="submitFeedback()">Submit Feedback</button>
                <p v-else class="alert alert-success">Thank you for your feedback</p>
              </div>
            </div>
            <!-- <div class="divider my-4">
              <div class="divider-text">Login Option</div>
            </div>

            <div class="d-flex justify-content-center">
              <router-link to='/login' class="btn btn-info me-3">
                Go to Login Page
              </router-link>
            </div> -->

          </div>
  </home-center-layout>
</template>

<script>
import HomeCenterLayout from "./Partials/HomeCenterLayout.vue";

export default {
  name: 'SurveyForm',
  metaInfo(){
    return {
        titleTemplate: this.new_title || 'Lead Survey'
      }
  },
  components: { HomeCenterLayout },
  data() {
    return {
      form: {
        sign_in: {
          identity: '',
          password: '',
          timezone: 'UTC'
        }
      },
      flag: {
        show_password: false
      },
      surveyInvitation: '',
      surveyDetails: '',
      survey_lead_invitation: '',
      surveyCompleted: false,
      feedBackSumitted: false,
      surveyFeedbacks: [],
      logo_url: null,
      new_title: null,
      lead_name: null,
    }
  },
  computed: {},
  methods: {
    getWeightArray: function (weight) {
      let weightArray = []
      for (let index = 1; index <= weight; index++) {
        weightArray.push(index)
      }
      return weightArray
    },
    markNumber: function (item, weight, index, w_index) {
      item.survey_details_response = weight
      const markedItemIndex = this.surveyFeedbacks.findIndex(data => data.survey_details_id == item.id)

      if (markedItemIndex > -1) {
        this.surveyFeedbacks.splice(markedItemIndex, 1)
      }

      const surveyFeed = {
        survey_details_id: item.id,
        index: index,
        w_index: w_index,
        survey_details_response: weight,
      }

      this.surveyFeedbacks.push(surveyFeed)
      this.surveyDetails.map(item => {
        item.responseEmpty = item.survey_details_response ? false : true
      })
    },
    checkMarkedItem: function (item, index, w_index) {
      const markedItem = this.surveyFeedbacks.find(data => data.survey_details_id == item.id && data.index == index && data.w_index >= w_index)
      return markedItem ? true : false
    },
    checkMarkedItem1: function (item, index, w_index) {
      const markedItem = this.surveyFeedbacks.find(data => data.survey_details_id == item.id && data.index == index && data.w_index == w_index)
      return markedItem ? true : false
    },
    markChecked: function () {
      this.surveyDetails.map(item => {
        item.responseEmpty = item.survey_details_response ? false : true
      })
    },
    getSurveyInvitationData: async function () {

      let ref = this;
      let jq = ref.jq();

      ref.wait_me('.survey_feedback_wait');
      try {
        const params = { ref_number: this.$route.params.ref_number }
        let res = await jq.get(ref.apiUrl("api/v1/client/getSurveyDataByRefNumber"), params);
        this.surveyInvitation = res.data.surveyInvitation
        this.surveyDetails = res.data.surveyDetails
        this.survey_lead_invitation = res.data.survey_lead_invitation
        this.new_title = res.data.title
        this.lead_name = res.data.lead_name
        if (res.data.survey_lead_invitation) {
          this.surveyCompleted = res.data.survey_lead_invitation.finish_time ? true : false
          if (this.surveyCompleted) {
            this.$router.push(`/lead-survey-completed/${this.$route.params.ref_number}`)
          }
        }

        this.logo_url=res.data.logo_url;

      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      } finally {
        ref.wait_me('.survey_feedback_wait', 'hide');
      }
    },
    submitFeedback: async function () {

      let ref = this;
      let jq = this.jq();

      this.feedBackSumitted = true
      
      this.surveyDetails.map(item =>{
        
        if(item.get_suggestion=='yes'){
          item.responseEmpty = item.survey_details_response ? false : true;
        }else{
          item.responseEmpty=false;
        }

      });

      const surveyEmptyFiledCheck = this.surveyDetails.find(item => item.responseEmpty == true)
      if (surveyEmptyFiledCheck) {
        return;
      }
      
      try {
        ref.wait_me('.survey_feedback_wait');
        const params = { surveyDetails: this.surveyDetails, survey_lead_invitation_id: this.survey_lead_invitation.id}
        let res = await jq.post(ref.apiUrl('api/v1/client/submit_survey_feedback'), params);
        ref.alert(res.msg);
        this.$router.push(`/lead-survey-completed/${this.$route.params.ref_number}`)
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      } finally {
        ref.wait_me('.survey_feedback_wait', 'hide');
      }
    },
  },
  created: function () {
    this.setup_urls();
    this.getSurveyInvitationData()
  }

}
</script>


<style scoped>
@import "../../static/frest/assets/vendor/css/pages/page-auth.css";

span.input-group-text {
  height: 32px !important;
}

.text-body {
    color: rgb(65, 65, 65)!important;
    font-size: 12px !important;
}
.table > tbody > tr > td {
    padding: 5px 10px 5px 10px !important;
}
.table > thead > tr > th {
    padding: 5px 10px !important;
}
.form-control {
  height: 26px !important;
}
.text-primary {
    color: #35c322!important;
}
</style>