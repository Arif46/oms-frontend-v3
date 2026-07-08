<template>
    <b-modal ref="leadRemarkModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">Remarks</span>
        </template>

        <div class="card wait_lead_remarks">
            <div class="card-body">
                <div class="row">
                    <div class="col-sm-12 d-flex">
                        <input v-model="lead_remarks.remarks" @keyup.enter="saveRemarks()" placeholder="Enter remarks"
                            class="form-control" />
                        <div class="ml-1">
                            <div v-if="editItem.id" class="d-flex">
                                <button class="btn btn-label-secondary btn-sm mr-1" @click="updateRemarks(editItem)">Update</button>
                                <button class="btn btn-danger btn-sm" @click="clearData()">Cancel</button>
                            </div>
                            <button v-else class="btn btn-label-secondary btn-sm" @click="saveRemarks()">Save</button>
                        </div>
                    </div>
                </div>
                <div class="form-row lead_remarks_list mt-1">
                    <div class="col-12">
                        <div class="form-row mt-1" v-for="(item, index) in pinnedRemarksList" :key="index">
                            <div class="col-12" v-if="item.remarks_by_me">
                                <div class="form-row">
                                    <div class="col-sm-7">
                                        <div class="d-flex align-items-center">
                                            <div class="avatar me-2" v-if="item.creator">
                                                <span class="avatar-initial rounded-circle bg-label-primary" v-html="avatarText(item.creator.name)"
                                                    v-tooltip="item.creator.name"></span>
                                            </div>
                                            <div>
                                                <div class="remarks_text_by_me">
                                                    <p class="p-0 m-0 mb-25" v-html="item.remarks_by_me"></p>
                                                </div>
                                                <small v-html="dNow(item.created_at)"></small>
                                            </div>
                                            <i v-tooltip="item.is_pinned ? 'Unpin Remarks' : 'Pin Remarks'" @click="pinRemarks(item)"
                                                class="fa fa-thumb-tack hand ml-1 mr-2" :class="item.is_pinned ? 'text-success' : 'text-dark'"></i>
                                            <i v-tooltip="'Edit'" @click="editData(item)"
                                                class="fa fa-pencil text-info hand ml-1 mr-2"></i>
                                            <i v-tooltip="'Delete'" @click="deleteData(item)"
                                                class="fa fa-trash hand text-danger"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12" v-else>
                                <div class="form-row">
                                    <div class="col-sm-7">
                                        <div class="d-flex align-items-center">
                                            <div class="avatar me-2" v-if="item.creator">
                                                <span class="avatar-initial rounded-circle bg-label-secondary" v-html="avatarText(item.creator.name)"
                                                    v-tooltip="item.creator.name"></span>
                                            </div>
                                            <div>
                                                <div class="remarks_text_other">
                                                    <p class="p-0 m-0 mb-25" v-html="item.remarks_by_other"></p>
                                                </div>
                                                <small v-html="dNow(item.created_at)"></small>
                                            </div>
                                            <i v-tooltip="item.is_pinned ? 'Unpin Remarks' : 'Pin Remarks'" @click="pinRemarks(item)"
                                                class="fa fa-thumb-tack hand ml-1 mr-2" :class="item.is_pinned ? 'text-success' : 'text-dark'"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="form-row mt-1" v-for="(item, index) in remarksListData" :key="index">
                            <div class="col-12" v-if="item.remarks_by_me">
                                <div class="form-row">
                                    <div class="col-sm-7">
                                        <div class="d-flex align-items-center">
                                            <div class="avatar me-2" v-if="item.creator">
                                                <span class="avatar-initial rounded-circle bg-label-primary" v-html="avatarText(item.creator.name)"
                                                    v-tooltip="item.creator.name"></span>
                                            </div>
                                            <div>
                                                <div class="remarks_text_by_me">
                                                    <p class="p-0 m-0 mb-25" v-html="item.remarks_by_me"></p>
                                                </div>
                                                <small v-html="dNow(item.created_at)"></small>
                                            </div>
                                            <i v-tooltip="item.is_pinned ? 'Unpin Remarks' : 'Pin Remarks'" @click="pinRemarks(item)"
                                                class="fa fa-thumb-tack hand ml-1 mr-2" :class="item.is_pinned ? 'text-success' : 'text-dark'"></i>
                                            <i v-tooltip="'Edit'" @click="editData(item)"
                                                class="fa fa-pencil text-info hand ml-1 mr-2"></i>
                                            <i v-tooltip="'Delete'" @click="deleteData(item)"
                                                class="fa fa-trash hand text-danger"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12" v-else>
                                <div class="form-row">
                                    <div class="col-sm-7">
                                        <div class="d-flex align-items-center">
                                            <div class="avatar me-2" v-if="item.creator">
                                                <span class="avatar-initial rounded-circle bg-label-secondary" v-html="avatarText(item.creator.name)"
                                                    v-tooltip="item.creator.name"></span>
                                            </div>
                                            <div>
                                                <div class="remarks_text_other">
                                                    <p class="p-0 m-0 mb-25" v-html="item.remarks_by_other"></p>
                                                </div>
                                                <small v-html="dNow(item.created_at)"></small>
                                            </div>
                                            <i v-tooltip="item.is_pinned ? 'Unpin Remarks' : 'Pin Remarks'" @click="pinRemarks(item)"
                                                class="fa fa-thumb-tack hand ml-1 mr-2" :class="item.is_pinned ? 'text-success' : 'text-dark'"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row mt-3">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadRemarkModal.hide()">Close</button>
            </div>
        </div>
    </b-modal>
</template>

<script>
// import swal from 'bootstrap-sweetalert';
import Swal from 'sweetalert2'

export default {
    name: 'LeadRemarksInList',
    // props: ['lead_id'],
    data: () => {
        return {
            pinnedRemarksList: [],
            remarksListData: [],
            lead_remarks: {
                remarks: '',
            },
            editItem: {},
            lead_id: '',
        };
    },
    watch: {
    },
    methods: {
        showModal(item) {
            this.$refs.leadRemarkModal.show()
            this.lead_id = item.id
            this.remarksListData = []
            this.pinnedRemarksList = []
            this.getRemarksListData()
        },
        clearData: function () {
            this.editItem = ''
            this.lead_remarks.remarks = ''
        },
        editData: function (item) {
            this.editItem = item
            this.lead_remarks.remarks = item.remarks
        },
        clearRemarks: function () {
            this.lead_remarks = {
                remarks: '',
            }
        },
        getRemarksListData: async function () {

            var ref = this;
            var jq = ref.jq();

            try {
                const params = Object.assign({}, { lead_id: this.lead_id })
                ref.wait_me('.wait_lead_remarks');
                var res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_lead_remarks_data'), params);
                const auth_user = this.auth_user
                if (res.data.list.length) {
                    this.remarksListData = res.data.list.map(item => {
                        item.remarks_by_other = ''
                        item.remarks_by_me = ''
                        if (item.creator.id == auth_user.id) {
                            item.remarks_by_me = item.remarks
                        } else {
                            item.remarks_by_other = item.remarks
                        }
                        return Object.assign({}, item)
                    })
                } else {
                    this.remarksListData = []
                }

                if (res.data.pinnedRemarks.length) {
                    this.pinnedRemarksList = res.data.pinnedRemarks.map(item => {
                        item.remarks_by_other = ''
                        item.remarks_by_me = ''
                        if (item.creator.id == auth_user.id) {
                            item.remarks_by_me = item.remarks
                        } else {
                            item.remarks_by_other = item.remarks
                        }
                        return Object.assign({}, item)
                    })
                } else {
                    this.pinnedRemarksList = []
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_lead_remarks', 'hide');
            }
        },
        saveRemarks: async function () {

            var ref = this;
            var jq = this.jq();

            try {
                const params = Object.assign({}, this.lead_remarks, { lead_id: this.lead_id })
                var res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_lead_remarks'), params);
                this.clearRemarks()
                this.getRemarksListData();
                ref.alert(res.msg);

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error')
            }

        },
        updateRemarks: async function (item) {

            var ref = this;
            var jq = this.jq();

            try {
                const params = Object.assign({ id: item.id }, this.lead_remarks, { lead_id: this.lead_id })
                var res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_remarks'), params);
                this.clearRemarks()
                this.getRemarksListData();
                this.editItem = {}
                ref.alert(res.msg);

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error')
            }

        },
        deleteData: function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Delete Remarks!',
                html: `Are you sure to delete?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteDataConfirmed(item)
                }
            })
        },
        deleteDataConfirmed: async function (item) {
            var ref = this;
            var jq = ref.jq();

            try {
                const params = Object.assign({}, { id: item.id })
                var res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_lead_remark'), params);
                this.getRemarksListData();
                // swal("Remarks Delete", res.msg, "success")
                this.alert(res.msg)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        pinRemarks: async function (item) {
            var ref = this;
            var jq = ref.jq();

            try {
                const params = Object.assign({}, { id: item.id })
                var res = await jq.post(ref.apiUrl('api/v1/client/ajax/pin_or_unpin_lead_remark'), params);
                this.getRemarksListData();
                this.alert(res.msg)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
    },
    computed: {
    },
    created: async function () {
        this.setup_urls();
    },
    mounted: function () {
    }
}
</script>

<style>

.lead_remarks_list {
    /* width: 100% !important; */
    max-height: 258px !important;
    overflow-y: auto;
    /* overflow-x: hidden; */
}

.lead_remarks_list::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    background-color: #F5F5F5;
    border-radius: 10px;
}

.lead_remarks_list::-webkit-scrollbar {
    width: 10px;
    background-color: #F5F5F5;
}

.lead_remarks_list::-webkit-scrollbar-thumb {
    background-color: #047EAF;
    border-radius: 10px;
    background-image: -webkit-linear-gradient(0deg, rgba(255, 255, 255, 0.5) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 255, 255, 0.5) 75%, transparent 75%, transparent)
}

.remarks_text_other {
    /* background: #197CF3; */
    background: #e4e6eb;
    /* background: #d7dae0; */
    color: #000;
    margin: 0px;
    padding: 10px 10px 10px 10px;
    border-radius: 20px 15px 15px 0px;
}

.remarks_text_by_me {
    /* background: #197CF3; */
    /* background: rgb(4, 126, 175); */
    background: rgb(90 141 238);
    color: #FFF;
    padding: 10px 10px 10px 10px;
    border-radius: 15px 20px 0px 15px;
    /* width: 270px; */
    /* display: inline-block; */
    /* text-align: right; */
}
</style>
