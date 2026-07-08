<template>
    <div v-if="employeeItemInfo" class="appointment-letter">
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
                <p class="mb-2">Date: {{ dDate(employeeItemInfo.joining_date) }}</p>
                <p class="mb-0">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</p>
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
        <div class="row pl-3 pr-3">
            <div class="col-md-12 text-center pl-5 pe-5">
                <h3>Appointment Letter</h3>
            </div>
        </div>
        <div class="row pl-3 pr-3">
            <div class="col-md-12 pl-5 pe-5">
                <p>
                    Dear {{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }},
                </p>
                <p class="text-justify">I am pleased to offer you the position of "<b>{{ employeeItemInfo.applicant && employeeItemInfo.applicant.job_vacancy ? employeeItemInfo.applicant.job_vacancy.job_title : '' }}</b>" subject to the following terms & conditions governing your employment at {{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}.</p>
                <ol>
                    <li><p class="text-justify">You agree to join on {{ dDate(employeeItemInfo.joining_date) }}.</p></li>
                    <li><p class="text-justify">In performing the above role, you will report to Managing Director.</p></li>
                    <li v-if="employeeItemInfo.employee_salaries"><p>Monthly remuneration will be BDT <b>{{ float2( employeeItemInfo.employee_salaries[0].salary) }}</b> gross.</p></li>
                    <li><p class="text-justify">The company may terminate your service during this period after giving notice in advance 1 month notice. If you terminate your job before one month’s notice period, you will pay an amount equivalent to 1 month salary to company account.</p></li>
                    <li><p class="text-justify">Promotion & compensation levels are a direct reflection of performance & the attainment of personal & company’s objectives.</p></li>
                    <li><p class="text-justify">The company will keep you advised in advance of changes which may be required from time to time in your duties, responsibilities, reporting relationships, location of your employment as deemed fit by the company & the company’s compensation & benefit plans, as circumstances warrant.</p></li>
                    <li><p class="text-justify">After becoming a permanent employee of the company, you will be required to sign in a 12 month contract of service.</p></li>
                    <li><p class="text-justify">Regular working hour will be 10:30 am to 8:00 pm, however in case of meeting deadlines you are expected to realize the actual timeline on yourself.</p></li>
                    <li><p class="text-justify">Weekly holidays will be Saturday & Sunday. If required, the company may request you to work on weekly holidays upon compensation. The Annual off days are shared in other file. You need to follow those holidays. If you want to take a leave, you need to inform the authority before 3 days.</p></li>
                    <li><p class="text-justify">Due to the nature of the IT industry, you must work honestly & faithfully conduct yourself & must diligently perform all duties requested of you. You must observe the secrecy of the company with respect to its business & affairs & those of its customers & you must not divulge any information concerning such affairs unless explicitly authorized to do so. In addition, you must not, either during & after your employment with the company, use or disclose to any person any information of which you become aware during your employment with the company.</p></li>
                    <div class="html2pdf__page-break"/>
                    <li class="mt-5 pt-3"><p class="text-justify">You agree that you don’t have any prior criminal case recorded against your name and you don’t include yourself in such work or behavior which endangers humanity and the state.</p></li>
                    <li><p class="text-justify">You agree to conduct yourself in a manner which is not prejudicial to the company’s interest & to obey the company’s rules, procedures & policies.</p></li>
                    <li><p class="text-justify">You will adhere to the company’s expectations as laid out in its Code of Employee Conduct. Non-compliance with the Code will be subject to disciplinary action & possibly dismissal.</p></li>
                    <li><p class="text-justify">You must faithfully account for & deliver to the company all monies, securities & other property, which you receive in course of your employment. Upon the termination of your employment, however caused, you will at once deliver to the company all such instruments received from the company during course of your employment.</p></li>
                </ol>
                <p class="text-justify">We look forward to having you amongst us & wish you a rewarding career with {{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}.</p>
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
    name: 'AppointmentLetterContent',
    props: ['employeeItemInfo'],
    data () {
        return {

        }
    },
}
</script>

<style>
.appointment-letter{
    color: #000;
}
</style>