<template>
  <section>
    <!-- <input type="hidden" v-model="bankForm.id"> -->
    <div class="form-row">

        <div class="form-group col-md-6">
        <label for="inputAddress"
          >Head Title <span class="text-danger">*</span></label
        >
        <input
          type="text"
          class="form-control"
          v-model="transaction.ac_head_title"
          placeholder="Head Title"
        />
      </div>
      <div class="form-group col-md-6">
        <label for="inputAddress"
          >Account Code <span class="text-danger">*</span></label
        >
        <input
          type="text"
          class="form-control"
          v-model="transaction.ac_code"
          placeholder="Account Code"
        />
      </div>

      <div class="form-group col-md-6">
        <label for="inputAddress"
          >Opening Balance <span class="text-danger">*</span></label
        >
        <input
          type="text"
          class="form-control"
          v-model="transaction.opening_balance"
          placeholder="Opening Balance"
        />
      </div>
      
      <div class="form-group col-md-6">
        <label class="form-label"
          >Type <span class="text-danger">*</span></label
        >
        <treeselect
          v-model="transaction.ac_type_id"
          :options="accountHeadType"
          placeholder="Select Company Type"
        />
      </div>

       <div class="form-group col-md-6">
        <label for="inputAddress"
          >Description<span class="text-danger">*</span></label
        >
        <textarea
          class="form-control"
          v-model="transaction.ac_head_desc"
          placeholder="Description"
        >
        </textarea>

    </div>


    </div>

    <b-button
      type="button"
      class="btn btn-primary pull-right"
      @click="saveNewBank()"
      >{{ btnName }}</b-button
    >
  </section>
</template>

<script>
import Swal from "sweetalert2";
import Treeselect from "@riophae/vue-treeselect";
export default {
  props: ["categoryData", 'editDataItem'],
  components: { Treeselect },
  data() {
    return {
      transaction: {
        id: null,
        ac_type_id: null,
        ac_head_desc: null,
        ac_code: null,
        opening_balance: 0
      },
      btnName: "Save",
    };
  },
  methods: {

    saveNewBank: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        const form_data = new FormData();
        form_data.append("ac_head_title", ref.transaction.ac_head_title);
        form_data.append("ac_code", ref.transaction.ac_code);
        form_data.append("ac_type_id", ref.transaction.ac_type_id);
        form_data.append("ac_head_desc", ref.transaction.ac_head_desc);
        form_data.append("opening_balance", ref.transaction.opening_balance);
        form_data.append("id", ref.transaction.id);

        // ref.wait_me(".wait_me_ladder_users");
        // let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_new_bank'), this.transaction);
        let res = await jq.ajax({
          url: ref.apiUrl("api/v1/client/ajax/store_new_account_category"),
          type: "POST",
          data: form_data,
          contentType: false, // Prevent jQuery from setting the content type
          processData: false, // Prevent jQuery from converting the data
        });
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });

        this.$emit("getBankInfos");
        // this.ladderUserListShow = true
        // this.getLadderUsersData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        // ref.wait_me(".wait_me_ladder_users", "hide");
      }
    },
  },
  created: function () {
    this.setup_urls();

    if (this.editDataItem) {
      this.transaction.id = this.editDataItem.id;
      this.transaction.ac_type_id = this.editDataItem.ac_type_id;
      this.transaction.ac_head_desc = this.editDataItem.ac_head_desc;
      this.transaction.ac_head_title = this.editDataItem.ac_head_title;
      this.transaction.ac_code = this.editDataItem.ac_code;
    }
  },
  mounted: function () {},
  computed: {
    // accountHeadType: function () {
    //     return this.dropdownList.accountHeadType
    // },
    accountHeadType: function () {
      if (this.categoryData && this.categoryData.length) {
        return this.categoryData.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });
      } else {
        return [];
      }
    },
  
  },
};
</script>
<style>
.btn-primary {
  background: #13426c !important;
  color: #ffffff !important;
}
</style>
