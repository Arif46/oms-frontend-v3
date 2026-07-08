<template>
    <b-modal ref="gradeStructuredAddOrUpdateModal" size="md" hide-footer>
        <template #modal-title>
            <span class="text-dark">{{ update ? 'Update' : 'Add New' }} {{grade_name}} Structure</span>
        </template>

        <div class="row">
            <div class="col-md-12">
                <table class="table">
                    <thead class="table-light text-light">
                        <tr>
                            <th style="color: #fff;">SL.</th>
                            <th style="color: #fff;">Grade</th>
                            <th class="text-right" style="color: #fff;">Amount</th>
                        </tr>
                    </thead>
                    <tbody class="table-border-bottom-0" v-if="gradeStructureListData && gradeStructureListData.length > 0">
                        <tr v-for="(item, index) in gradeStructureListData" :key="index">
                            <td>{{ index + 1 }}</td>
                            <td>{{ item.payroll_head_name }}</td>
                            <td class="text-right">
                                <input type="number" v-model="item.amount" @input="calculateTotal" placeholder="Enter Amount" class="form-control" />
                            </td>
                        </tr>
                    </tbody>
                    <tbody v-else class="table-border-bottom-0">
                        <tr>
                            <th colspan="3" class="text-center">
                                <span v-if="gradeStructureListData === null">Processing...</span>
                                <span v-else class="text-danger">
                                    <i class="fa fa-exclamation-triangle"></i>
                                    Found no data.
                                </span>
                            </th>
                        </tr>
                    </tbody>
                     <tfoot>
                        <tr>
                            <th colspan="2">Total Amount</th>
                            <th class="text-right">{{ totalAmount }}</th>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
 
        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.gradeStructuredAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-primary btn-sm waves-effect waves-float waves-light" v-if="update"
                    v-on:click="updatedData()">Update</button>
                <button type="button" class="btn btn-primary btn-sm waves-effect waves-float waves-light" v-else
                    v-on:click="storeData()">Save</button>
            </div>
        </div>
    </b-modal>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
    name: 'AddOrUpdateGradeStructure',
    metaInfo: {
        titleTemplate: '%s | Add Or Update Grade Structure'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            id: '',
            grade_name: null,
            gradeStructureListData: null,
            amounts: [],
            cps_id: [],
            payroll_h_id: [],
            totalAmount: 0,
            update: false
        }
    },
    computed: {
    },
    methods: {
        resetData() {
            this.amounts,
            this.update = false
            this.totalAmount = 0
        },
        addOrUpdateGradeStructureModal(item) {
            this.resetData()
            this.getGradeStructureListData(item);
            this.$refs.gradeStructuredAddOrUpdateModal.show()
        },
        hideGradeStructureAddOrUpdateModal() {
            this.resetData()
            this.$refs.gradeStructuredAddOrUpdateModal.hide()
        },
        editData(item) {
            this.addOrUpdateGradeStructureModal()
            this.grade = JSON.parse(JSON.stringify(item))
        },
          getGradeStructureListData: async function (item) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/get_grade_structure_data");
            let jq = ref.jq();
            try {
                let res = await jq.get(url, {
                    id: item
                });
                this.grade_name = res.data.grade.name;

               if (res.data.grade.brackdowns && res.data.grade.brackdowns.length > 0) {
                    this.update = true
                    let amount = 0
                    this.gradeStructureListData = res.data.grade.brackdowns.map(item => {
                        amount += parseFloat(item.amount);
                        return {
                            id:item.id,
                            payroll_head_name:item.payroll_head.name,
                            payroll_h_id:item.payroll_h_id,
                            cps_id:item.cps_id,
                            amount: item.amount
                        };
                    });
                    this.totalAmount = parseFloat(amount).toFixed(2)
                } else {
                    this.gradeStructureListData = res.data.data.map(item => {
                        return {
                            ...item,
                            amount: ''
                        };
                    });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        storeData: async function () {
            let ref = this;
            let jq = ref.jq();
            try {
                let params = this.gradeStructureListData
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_grade_structure_data'), { params });
                this.$refs.gradeStructuredAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let params = this.gradeStructureListData
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_grade_structure_data'), { params });
                this.$refs.gradeStructuredAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.hideGradeStructureAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        calculateTotal() {
            let amount = 0
           for (let i = 0; i < this.gradeStructureListData.length; i++) {
             amount += parseFloat(this.gradeStructureListData[i].amount || 0);
            }
            this.totalAmount = parseFloat(amount).toFixed(2)
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
    }
}
</script>
<style scoped>
.btn-label-secondary,.bg-label-secondary, .btn-primary,.swal2-confirm{
    background: #13426C!important;
    color:#ffffff!important;
  }
  .btn-primary,.swal2-confirm{
    border-color:#13426C!important;
  }
</style>
