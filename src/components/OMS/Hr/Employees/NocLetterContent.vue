<template>
    <div class="noc-letter">
        <div class="row bg-info p-3">
            <div class="col-md-12 text-center">
                <h1 class="display-5 text-white" v-if="employeeItemInfo.company" v-html="employeeItemInfo.company.company_name"></h1>
                    <p class="text-white">Address: 
                    <span v-if="employeeItemInfo.company && employeeItemInfo.company.head_office && employeeItemInfo.company.head_office.address">
                        {{ employeeItemInfo.company.head_office.address.address ? `${employeeItemInfo.company.head_office.address.address}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.area ? `${employeeItemInfo.company.head_office.address.area.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.district ? `${employeeItemInfo.company.head_office.address.district.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.state ? `${employeeItemInfo.company.head_office.address.state.name}.` : '' }}
                    </span>
                </p>
            </div>
        </div>
        <div class="row p-3">
            <div class="col-md-12 pl-5 pe-5">
                <p class="mb-2">Date: {{ dDate(new Date()) }}</p>
                <p class="text-justify">To Whom It May Concern,</p>
                <p class="text-justify">This letter is to certify that <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> is an employee of <strong v-if="employeeItemInfo.company" v-html="employeeItemInfo.company.company_name"></strong> and is currently serving as a <strong >{{ employeeItemInfo.applicant && employeeItemInfo.applicant.job_vacancy ? employeeItemInfo.applicant.job_vacancy.job_title : '' }}</strong> in our organization.</p>
                <p class="text-justify">We have no objection to Mr./Ms. {{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }} pursuing any professional or personal opportunities outside of his/her employment with us. We acknowledge that he/she has shown a great level of commitment and dedication toward his/her job during his/her tenure at <strong v-if="employeeItemInfo.company" v-html="employeeItemInfo.company.company_name"></strong>.</p>
                <p class="text-justify">During his/her employment with us, Mr./Ms. {{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }} has demonstrated exceptional skills in strategic planning, market research, and data analysis. His/her contributions have been highly valued by the management and have played a significant role in the success of our organization.</p>
                <p class="text-justify">We wish him/her all the best in his/her future endeavors and are confident that he/she will excel in his/her future endeavors as he/she has done during his/her time with us.</p>
                <p class="text-justify">Sincerely,</p>
            </div>
        </div>
        <div class="row p-3">
            <div class="col-md-12 mt-5 pl-5 pe-5">
                <p class="mb-1"><strong>CEO</strong></p>
                <p class="mb-1">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</p>
                <div v-if="employeeItemInfo.company && employeeItemInfo.company.head_office && employeeItemInfo.company.head_office.address">
                    <p class="mb-0">
                        <span v-if="employeeItemInfo.company.head_office.address.address">
                            {{ `${employeeItemInfo.company.head_office.address.address}` }}
                        </span>
                    </p>
                    <p class="mb-0">
                        {{ employeeItemInfo.company.head_office.address.area ? `${employeeItemInfo.company.head_office.address.area.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.district ? `${employeeItemInfo.company.head_office.address.district.name}, ` : '' }}
                        {{ employeeItemInfo.company.head_office.address.state ? `${employeeItemInfo.company.head_office.address.state.name}.` : '' }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'NocLetterContent',
    props: ['employeeItemInfo'],
    data () {
        return {

        }
    },
}
</script>

<style scoped>
.noc-letter {
    color: #000;
}
</style>
