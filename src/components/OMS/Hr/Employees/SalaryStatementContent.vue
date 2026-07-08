<template>
  <div class="salary-statement">
    <div class="row bg-info p-3">
      <div class="col-md-12 text-center">
        <h1 class="display-5 text-white">{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</h1>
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
        <p class="text-justify">
          This is to certify that <strong>{{ `${employeeItemInfo.first_name} ${employeeItemInfo.last_name}` }}</strong> is currently working as a <strong>{{ employeeItemInfo.jobTitle }}</strong> at <strong>{{ employeeItemInfo.company ? employeeItemInfo.company.company_name : '' }}</strong>.
        </p>
        <p class="text-justify">
          His/her salary details are as follows:
        </p>

        <table class="table table-bordered">
          <thead>
            <tr>
                <th>SL.</th>
                <th>Month/Year</th>
                <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, bd_index) in ePay" :key="bd_index">
                <td class="align-middle">
                <span class="d-font-size">
                    {{ bd_index + 1 }}
                </span>
                </td>
                <td class="align-middle">
                 {{item.e_pay_month.month}}/{{item.e_pay_month.year}}
                </td>
                <td class="align-middle">
                {{item.amount}}
                </td>
            </tr>
          </tbody>
        </table>

        <p class="text-justify">
          This certificate is issued upon his request for whatever purpose it may serve.
        </p>

        <p class="text-justify">
          We hereby confirm that the above information is true and correct as per our official records.
        </p>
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
  name: 'SalaryStatementContent',
  props: ['employeeItemInfo', 'ePay'],
     data () {
        return {

        }
    },
}
</script>

<style scoped>
.salary-statement {
    color: #000;
}
</style>
