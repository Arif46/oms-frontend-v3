<template>
  <section style="margin-top: -30px;">
    <div class="row mt-2 wait_me_ladder_users">
      <div class="col">
        <div class="row">
          <div class="col">
            <div class="form-group">
              <label class="form-label" for="user_id">
                Asset User <span class="text-danger">*</span>
              </label>
              <treeselect
                :options="employeeList"
                placeholder="Select User"
                id="user_id"
                v-model="AssetUserForm.user_id"
              />
            </div>
          </div>

           <div class="col">
            <div class="form-group">
              <label class="form-label" for="user_id">
                Assign Date <span class="text-danger">*</span>
              </label>
             <flat-pickr class="form-control" id="assign_date" v-model="AssetUserForm.assign_date" :config="configs.fp_start_date" placeholder="Select date" /> 
            </div>
          </div>

        </div>

        <!-- Assign Date -->
        <!-- <div class="row">
          <div class="col">
            <div class="form-group">
              <label class="form-label" for="assign_date">
                Assign Date <span class="text-danger">*</span>
              </label>
               <flat-pickr class="form-control" id="assign_date" v-model="AssetUserForm.assign_date" :config="configs.fp_start_date" placeholder="Select date" /> 
            </div>
          </div>
        </div> -->

        <div class="row">
          <div class="col" style="text-align: right;">
            <b-button class="btn btn-danger btn-sm mr-2" @click="onCancel">Cancel</b-button>
            <b-button
              class="btn btn-primary btn-sm"
              :disabled="!AssetUserForm.user_id || !AssetUserForm.assign_date || saving"
              @click="saveAssetUser"
            >
              {{ saving ? 'Saving...' : 'Save' }}
            </b-button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
import Swal from "sweetalert2";

export default {
  props: ["asset_info_id"],
  components: { Treeselect },
  data() {
    return {
      configs:{
                fp_start_date:{
                    maxDate: 'today',
                },
                fp_end_date:{
                    maxDate: 'today',
                }
            },
      saving: false,
      AssetUserForm: {
        asset_id: this.asset_info_id,
        user_id: null,
        assign_date: null, // YYYY-MM-DD
      },
      employeeList: [],
    };
  },
  methods: {
    onCancel() {
      this.$emit("close");
    },
    async getEmployees() {
      const ref = this;
      const jq = ref.jq();
      try {
        const res = await jq.get(ref.apiUrl("api/v1/client/ajax/employee_list"));
        if (res.data && res.data.employees && res.data.employees.length) {
          this.employeeList = res.data.employees.map(e => ({
            id: e.id,
            label: `${e.first_name} ${e.last_name}`,
          }));
        }
      } catch (err) {
        this.alert(ref.err_msg(err), "error");
      }
    },
    async saveAssetUser() {
      const ref = this;
      const jq = ref.jq();

      if (!this.AssetUserForm.user_id || !this.AssetUserForm.assign_date) {
        this.alert("Please select a user and assign date.", "warning");
        return;
      }

      try {
        this.saving = true;
        ref.wait_me(".wait_me_ladder_users");
        const res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/store_asset_user"),
          this.AssetUserForm
        );

        Swal.fire({ icon: "success", title: res.msg, showConfirmButton: false, timer: 1500 });

        // tell parent to refresh the list
        this.$emit("saved", {
          assetId: this.AssetUserForm.asset_id,
          userId:  this.AssetUserForm.user_id,
          assignDate: this.AssetUserForm.assign_date,
        });

        this.$emit("close"); // close after success
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        this.saving = false;
        ref.wait_me(".wait_me_ladder_users", "hide");
      }
    },
  },
  created() {
    this.setup_urls();
    // default assign date to today (YYYY-MM-DD)
    this.AssetUserForm.assign_date = new Date().toISOString().slice(0, 10);
  },
  mounted() {
    this.getEmployees();
  },
};
</script>
