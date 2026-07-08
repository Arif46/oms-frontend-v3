<template>
    <section class="">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">CMR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"><router-link :to="`/crm/newsletter/list`">Newsletters</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">{{ form_data.id ? 'Update' : 'Add New' }} Newsletter</span>
            </div>
            <div class="row">
                <div class="col-md-8 offset-md-2" style="background:#EFEFEF;padding:20px;border-radius:10px">
                    <div class="card wait_me_create_invoice" >
                        <div class="card-body" style="background:#FFF;border-radius:10px">
                            <div class="text-nowrap ">
                                <div class="row" >
                                    <h5 class="card-title margin-bottom-unset text-gradient text-bold-800">Email Section</h5>
                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-12">
                                        <label for="client">Recipients <span class="text-danger">*</span></label>
                                        <treeselect multiple v-model="form_data.lead_ids" :options="newsletterGroupList" placeholder="Select Recipients" autocomplete="off"/>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-12">
                                        <label for="campaign_name">Campaign Name <span class="text-danger">*</span></label>
                                        <input type="text" v-model="form_data.campaign_name" class="form-control" id="campaign_name">
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-12">
                                        <label for="subject">Subject <span class="text-danger">*</span></label>
                                        <input type="text" v-model="form_data.subject" class="form-control" id="subject">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- <div class="col-md-6">
                    <div class="card mb-3 wait_me_create_invoice" v-for="(item, index) in form_data.batch_email_sections" :key="index">
                        <div class="card-body">
                            <div class="text-nowrap">
                                <div class="form-row">
                                    <div class="col-md-8">
                                        <h5 class="card-title margin-bottom-unset text-gradient text-bold-800">Email Template Section</h5>
                                    </div>
                                    <div class="col-md-4 text-right">
                                        <i class="fa fa-plus-circle font-size-20 text-info cursor-pointer" v-tooltip="'Add new section'" @click="addNewEmailSection()"></i>
                                        <i v-if="form_data.batch_email_sections.length > 1" class="fa fa-times-circle font-size-20 text-danger cursor-pointer ml-2" v-tooltip="'Delete this section'" @click="removeEmailSection(index)"></i>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-12">
                                        <label for="title">Title <span class="text-danger">*</span></label>
                                        <input type="text" v-model="item.title" class="form-control" id="title">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <label for="btn_text">Button Text</label>
                                        <input type="text" v-model="item.btn_text" class="form-control" id="btn_text">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <label for="btn_url">Button URL</label>
                                        <input type="url" v-model="item.btn_url" class="form-control" id="btn_url">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <label for="img_id">Image</label>
                                        <input type="file" class="form-control" id="img_id" v-on:change="add_attachment($event, item)">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <label for="body">Email Body</label>
                                        <vue-editor v-model="item.body" :editorToolbar="customToolbar"></vue-editor>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="col-md-12 text-right">
                            <button class="btn btn-danger btn-sm mr-2" @click="createNewsLetter()">Save as Draft</button>
                            <button class="btn btn-success btn-sm" @click="createNewsLetter()">Save and Send <i class="fa fa-envelope-o" aria-hidden="true"></i></button>
                        </div>
                    </div>
                </div> -->
            </div>


            <div class="form-row mt-3">
                <div class="col-md-12">
                    <div class="card p-3">
                        <div class="row">
                            <h5 class="card-title margin-bottom-unset text-gradient text-bold-800">Email Template</h5>
                        </div>
                        <!-- <button v-on:click="saveDesign">Save Design</button>
                        <button v-on:click="exportHtml">Export HTML</button> -->

                        <EmailEditor
                            style="height: 300px; background: orange;"
                            :appearance="editorConfig.appearance"
                            :editor-id="editorConfig.editorId"
                            :min-height="editorConfig.minHeight"
                            :project-id="editorConfig.projectId"
                            :locale="editorConfig.locale"
                            :tools="editorConfig.tools"
                            :options="editorConfig.options"
                            ref="emailEditor"
                            v-on:load="editorLoaded"
                            v-on:ready="editorReady"
                        />
                    </div>
                </div>
            </div>

            <div class="form-row mt-3">
                <div class="col-md-12 text-right">
                     <button class="btn btn-danger btn-sm mr-2" @click="$router.back()">
                  Back
                </button>
                    <button class="btn btn-success btn-sm" @click="createNewsLetter()">
                        <span v-if="form_data.id">Update</span>
                        <span v-else>Save</span>
                    </button>
                    <!-- <button class="btn btn-success btn-sm" @click="saveNewsletterAndSend()">Save and Send <i class="fa fa-envelope-o" aria-hidden="true"></i></button> -->
                </div>
            </div>

        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect';
import moment from 'moment';
// import the styles
// import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
// import { BFormCheckbox } from 'bootstrap-vue'
// import { component } from 'vue-mce';
// import Editor from '@tinymce/tinymce-vue'
// import Vue from 'vue';
// import VueMce from 'vue-mce';
import designFile from './design.json';


// Vue.use(VueMce);
// import { VueEditor, Quill } from "vue2-editor";
import { EmailEditor } from 'vue-email-editor';

export default {
    name: 'CreateInvoice',
    metaInfo: {
        titleTemplate: '%s | Create Invoice'
    },
    components: {
        MainLayout,
        Treeselect,
        // BFormCheckbox,
        // 'vue-mce': component,
        // VueEditor,
        EmailEditor
    },
    data() {
        return {
            listData: null,
            showFilter: true,
            editorConfig: {
                editorId: 'text-editor',
                minHeight: '600px',
                locale: 'en',
                projectId: 45454454, // replace with your project id
                tools: {
                    social: {
                        enabled: true
                    },
                    image: {
                        enabled: false,
                    },
                    form: {
                        properties: {
                            fields: {
                            value: [{
                                "name": "first_name",
                                "type": "text",
                                "label": "First Name",
                                "placeholder_text": "Enter first name here",
                                "show_label": true,
                                "required": true
                            }, {
                                "name": "last_name",
                                "type": "text",
                                "label": "Last Name",
                                "placeholder_text": "Enter last name here",
                                "show_label": true,
                                "required": false
                            }, {
                                "name": "email",
                                "type": "email",
                                "label": "Email",
                                "placeholder_text": "Enter email here",
                                "show_label": true,
                                "required": true
                            }],
                            }
                        }
                    },
                    // video: {
                    //     enabled: true
                    // }
                },
                options: {},
                appearance: {
                    // theme: 'dark',
                    panels: {
                        tools: {
                            dock: 'right',
                        },
                    },
                    // loader: {
                    //     html: '<div class="custom-spinner"></div>',
                    //     css: '.custom-spinner { color: red; }'
                    // }
                },
            },
            configs:{
                // minDate: 'today'
                dateFormat: 'd M Y'
            },
            editData: '',
            form_data: {
                id: '',
                lead_ids: [],
                campaign_name: '',
                subject: '',
                filter_query: '',
                design: '',
                total_recipients: 0,
                batch_email_recipients: [
                    {
                        name: '',
                        email: '',
                    }
                ],
                batch_email_sections: [
                    {
                        title: '',
                        img_id: null,
                        btn_text: '',
                        btn_url: '',
                        body: '',
                    }
                ]
            },
            lead_list: [],
            customToolbar: [
                ["bold", "italic", "underline"],
                [{ list: "ordered" }, { list: "bullet" }],
                ["image", "code-block"]
            ],
            vuemce_config: {
                theme: 'modern',
                fontsize_formats: "8px 10px 12px 14px 16px 18px 20px 22px 24px 26px 39px 34px 38px 42px 48px",
                plugins: 'print preview fullpage powerpaste searchreplace autolink',
                toolbar1: 'formatselect fontsizeselect | bold italic strikethrough forecolor backcolor link',
            },
            newsletter_group: [],
        }
    },
    computed: {
        jsonDesign: function () {
            return this.cn(this.editData, 'filter_query')
        },
        newsletterGroupList: function () {
            const lists = this.newsletter_group;

            if (lists && lists.length) {
                return lists.map(item => {
                    const count = item.lead_newsletter_groups_count || 0;

                    return {
                        id: item.id,
                        label: count
                            ? `${item.group_name} ( ${count} )`
                            : item.group_name,
                    };
                });
            }
            return [];
        }

    },
    watch: {
    },
    methods: {
        // called when the editor is created
        editorLoaded() {
            if(this.form_data.id){
                this.getNewsLetterDataById();
            }
        },
        // called when the editor has finished loading
        editorReady() {
            console.log('editorReady');
        },
        saveDesign() {
            this.$refs.emailEditor.editor.saveDesign((design) => {
                console.log('saveDesign', design);
            });
        },
        exportHtml() {
            this.$refs.emailEditor.editor.exportHtml((data) => {
                console.log('exportHtml', data);
            });
        },
        addNewEmailSection: function (){
            this.form_data.batch_email_sections.push({
                        title: '',
                        img_id: null,
                        btn_text: '',
                        btn_url: '',
                        body: '',
                    })
        },
        removeEmailSection: function (index){
            this.form_data.batch_email_sections.splice(index, 1)
        },
        removeAttachment(index){
            // this.form_data.attachmentFiles = e.target.files[0];
            this.form_data.attachmentFiles.splice(index, 1)
        },
        setAttachments(e){
            // this.form_data.attachmentFiles = e.target.files[0];
            const attachmentFile = {
                file: e.target.files[0],
                name: e.target.files[0].name,
            }
            this.form_data.attachmentFiles.push(attachmentFile)

            for (let file of e.target.files) {
                this.form_data.files.push(file)
            }
            this.$refs.inputFile.value = null
        },
        add_attachment: function (e, row) {

            let file_input = e.target.files[0];
            let file_input_path = e.target.value;

            let reader = new FileReader();
            console.log('file_input', file_input);
            if(file_input['size'] < 5242880){
                let allowedExtensions = /(\.jpg|\.jpeg|\.bmp|\.gif|\.png)$/i;

                if (!allowedExtensions.exec(file_input_path)) {
                    this.alert('File type should be jpg/jpeg/png/gif!', 'error')
                    return false;
                }

                reader.onloadend = () => {
                    row.image_url = reader.result;
                }
                reader.readAsDataURL(file_input);
                row.image_file = file_input
            } else {
                this.alert('File size should be maximus 5MB!', 'error')
            }
        },
        get_lead_list: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/get_lead_list');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                // this.lead_list = res.data.data;
                this.newsletter_group = res.data.newsletter_group;
                console.log('this new letter',this.newsletter_group);
                // console.log('kdada', this.newsletter_group);

            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            }
        },
        saveNewsletterAndSend: function() {
            this.createNewsLetter(true)
        },
        createNewsLetter: async function (sendMail = false) {
            this.$refs.emailEditor.editor.exportHtml((editorData) => {

                let ref = this;
                let jq = ref.jq();
                ref.wait_me(".wait_me_create_invoice");
                // this.form_data.total_recipients = this.form_data.lead_ids.length
                var formData = new FormData();

                formData.append('id', this.form_data.id);
                formData.append('campaign_name', this.form_data.campaign_name);
                formData.append('subject', this.form_data.subject);
                formData.append('total_recipients', this.form_data.lead_ids.length);
                formData.append('lead_ids', this.form_data.lead_ids);
                // formData.append('filter_query', this.form_data.filter_query);
                formData.append('filter_query', null);
                formData.append('template_design', JSON.stringify(editorData.design));
                formData.append('template_html', editorData.html);

                // console.log('data', data)

                // let bodyText = data.html
                let bodyText = 'hello'
                // console.log('exportHtml', data);

                // formData.append('bodyText', bodyText);

                ref.form_data.batch_email_sections.forEach((item, index) => {

                    if (item.image_file) {
                        formData.append('sections['+ index +'][attachment]', item.image_file);
                    } else if (item.image_url) {
                        formData.append('sections['+ index +'][attachment]', null);
                    } else {
                        formData.append('sections['+ index +'][attachment]', false);
                    }

                    formData.append('sections['+ index +'][id]', item.id);
                    formData.append('sections['+ index +'][title]', item.title);
                    formData.append('sections['+ index +'][btn_text]', item.btn_text);
                    formData.append('sections['+ index +'][btn_url]', item.btn_url);
                    // formData.append('sections['+ index +'][body_text]', item.body_text);
                    formData.append('sections['+ index +'][body_text]', bodyText);
                    // formData.append('sections['+ index +'][preview_photo]', item.preview_photo);
                });

                // console.log('formData', formData)
                try{

                    jq.ajax({
                        url: this.base_url + '/api/v1/client/ajax/save_batch_email_data',
                        data: formData,
                        processData: false,
                        contentType: false,
                        enctype: 'multipart/form-data',
                        cache: false,
                        type: 'POST',
                        success: function ( res ) {
                            Swal.fire({
                                icon: 'success',
                                title: res.msg,
                                showConfirmButton: false,
                                timer: 2000
                            });
                            if (sendMail) {
                                ref.sendMailToAllRecipientConfirmed(res.data.batchEmail)
                            }
                            setTimeout(
                                function () {
                                    ref.$router.push({ path: '/crm/newsletter/list'}).catch(()=>{});
                                }.bind(ref),
                                3000
                            );
                        },
                        error: function ( err_msg ) {
                            ref.alert(ref.err_msg(err_msg), "error");
                        }
                    });


                }catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                }finally{
                    ref.wait_me(".wait_me_create_invoice", 'hide');
                }

            })

        },
        sendMailToAllRecipientConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/send_newsletter_email_to_all_recipient');
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data')

                let res = await jq.post(url, item);
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide')
            }
        },
        getNewsLetterDataById: async function(){
            let ref=this;
            var form_data_val = {
                id: ref.form_data.id
            };
            let url=ref.apiUrl('api/v1/client/ajax/get_news_letter_data_by_id');

            let jq=ref.jq();
            try {
                let res=await jq.get(url, form_data_val);
                // alert(res.upd_info.invoice_code);
                // console.log(res.data.upd_info.aws_link);

                ref.form_data = res.data.data

                ref.form_data.batch_email_sections = []
                if (res.data.data && res.data.data.sections.length) {
                    ref.form_data.batch_email_sections = res.data.data.sections
                }

                this.editData = res.data.data

                if(res.data.data) {
                    ref.form_data.design = JSON.parse(res.data.data.filter_query)

                    const templateDesign = JSON.parse(res.data.data.template_design)

                    // console.log('designFile', designFile)
                    console.log('templateDesign', JSON.parse(templateDesign))

                    // this.$refs.emailEditor.editor.loadDesign(designFile)
                    this.$refs.emailEditor.editor.loadDesign(JSON.parse(templateDesign))
                }

            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            }
        },
        addRow: function() {
            this.form_data.invoice_data.push({service_id: null,particular: '',payable_amount: 0,paid_amount: 0})
        },
        removeRow: function(index) {
            this.remove_row(this.form_data.invoice_data, index);
            // this.form_data.invoice_data.push({particular: null,payable_amount: null,paid_amount: null})
        },
        onProgress(event) {
            console.log(`Processed: ${event} / 100`);
        },
    },
    created: function () {
        this.setup_urls();
        if(typeof this.hash_id(this.$route.params.id, false)[0] === "undefined"){
            this.form_data.id = 0;
        }else{
            this.form_data.id = this.hash_id(this.$route.params.id, false)[0];
        }

    },
    mounted: function () {
        this.get_lead_list();
    }
}
</script>
<style scoped>
.invoice_details_table tr {}
.invoice_details_table tr th{
    padding: 5px !important;
}
.invoice_details_table tr td{
    padding: 5px !important;
}

.ql-toolbar .ql-formats {
    margin-bottom: 0px !important;
    float: left !important;
}
.ql-picker.ql-color-picker svg {
    width: 18px!important;
    height: 18px!important;
}
.ql-toolbar button svg {
    width: 16px !important;
    height: 16px !important;
}
#vue_text_editor .ql-editor {
    min-height: 200px !important;
    font-size: 14px !important;
}

.quillWrapper .ql-snow.ql-toolbar {
        padding-top: 8px;
        padding-bottom: 0px !important;
        background: #f5f4fd !important;
    }

  .ql-toolbar.ql-snow .ql-picker-label {
      border: 1px solid transparent;
      font-size: 12px !important;
      margin-left: -4px !important;
      font-weight: 500 !important;
  }

  .ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
    position: absolute;
    margin-top: -9px !important;
    right: -6px !important;
    top: 48% !important;
    width: 18px !important;
    margin-left: -5px !important;
}
.quillWrapper .ql-snow .ql-stroke {
    stroke: rgba(63,63,63,.95);
    stroke-linecap: square;
    stroke-linejoin: initial;
    stroke-width: 1px;
}

.ql-snow .ql-picker.ql-header {
    width: 45px !important;
    background: #fff !important;
    border-radius: 2px !important;
    font-weight: 700 !important;
}

.quillWrapper .ql-toolbar.ql-snow .ql-formats {
    vertical-align: top;
    background: #fff !important;
    border-radius: 3px !important;
    padding: 0px !important;
}

.quillWrapper .ql-snow.ql-toolbar button svg {
    width: 14px !important;
    height: 20px !important;
}

.quillWrapper .ql-snow .ql-stroke {
    stroke: rgba(63,63,63,.95);
    stroke-linecap: square;
    stroke-linejoin: initial;
    stroke-width: none !important;
}

.quillWrapper .ql-snow.ql-toolbar {
    padding-top: 3px !important;
    padding-bottom: 0px !important;
}

.quillWrapper .ql-snow.ql-toolbar .ql-formats {
    margin-bottom: 5px !important;
}

.quillWrapper .ql-toolbar.ql-snow .ql-formats {
    vertical-align: top;
    background: #fff !important;
    border-radius: 3px !important;
    padding: 0px !important;
}

.ql-toolbar.ql-snow .ql-formats {
    margin-right: 5px !important;
}

.ql-picker.ql-color-picker svg {
    width: 18px !important;
    height: 18px !important;
    margin-left: 4px !important;
}

.ql-toolbar.ql-snow {
    border: 1px solid #d8e2e7 !important;
    box-sizing: border-box;
    font-family: 'Helvetica Neue',Helvetica,Arial,sans-serif;
    padding: 8px;
    border-radius: 2px !important;
}

.ql-editor {
    min-height: 230px !important;
    font-size: 12px !important;
}

.quillWrapper .ql-snow .ql-stroke {
    stroke: rgba(63,63,63,.95);
    stroke-linecap: square;
    stroke-linejoin: initial;
    stroke-width: 1.5px !important;
}

.ql-container.ql-snow {
    border: 1px solid #ccc;
    border-bottom-left-radius: 2px !important;
    border-bottom-right-radius: 2px !important;
}

.ql-picker:not(.ql-background) {
    position: relative;
    top: 1px !important;
}

/* .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before, .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before {
    content: '' !important;
} */

.ql-snow .ql-picker.ql-header .ql-picker-item::before, .ql-snow .ql-picker.ql-header .ql-picker-label::before {
    content: 'Font' !important;
}

.ql-editor.ql-blank::before {
    color: rgba(0,0,0,.6);
    content: attr(data-placeholder);
    font-style: normal !important;
    left: 15px;
    pointer-events: none;
    position: absolute;
    right: 15px;
}
.ql-snow.ql-toolbar button:hover {
    background-color: #919fa9 !important;
    border-radius: .25rem;
}
.ql-snow.ql-toolbar button:hover .ql-stroke{
    stroke: #fff !important;
}
.ql-snow.ql-toolbar button:hover .ql-fill{
    fill: #fff !important;
}
.ql-snow.ql-toolbar .ql-picker-label:hover{
  background-color: #919fa9 !important;
  color: #fff !important;
  border-radius: .25rem;
}
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke{
  stroke: rgba(63,63,63,.95) !important;
}
.ql-snow .ql-toolbar button svg, .ql-snow.ql-toolbar button svg {
    float: initial !important;
}
.ql-picker.ql-color-picker svg {
    width: auto !important;
    height: auto !important;
    margin-left: auto !important;
}
.ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    border-color: transparent !important;
}
.quillWrapper .ql-toolbar.ql-snow .ql-formats:last-child{
  background: transparent !important;
}
.ql-snow.ql-toolbar .ql-formats .ql-picker-label{
  background: #fff !important;
}
.ql-snow.ql-toolbar .ql-formats:last-child .ql-picker-label{
  background: #fff !important;
  border-radius: .25rem;
}
.ql-snow.ql-toolbar .ql-formats:last-child .ql-picker-label:hover{
  background: #919fa9 !important;
}
.ql-snow.ql-toolbar .ql-formats:last-child .ql-picker-label:hover .ql-stroke{
  stroke: #fff !important;
}
.ql-snow.ql-toolbar .ql-formats:last-child .ql-picker.ql-color-picker svg {
    width: auto !important;
    height: auto !important;
    margin-left: auto !important;
}
.quillWrapper .ql-toolbar.ql-snow .ql-formats:first-child{
  background: transparent !important;
}
.ql-snow.ql-toolbar .ql-formats .ql-picker-label{
  background: #fff !important;
}
.ql-snow.ql-toolbar .ql-formats:first-child .ql-picker-label{
  background: #fff !important;
  border-radius: .25rem;
  padding-right: 40px !important;
}
.ql-snow.ql-toolbar .ql-formats:first-child .ql-picker-label:hover{
  background: #919fa9 !important;
}
.ql-snow.ql-toolbar .ql-formats:first-child .ql-picker-label:hover .ql-stroke{
  stroke: #fff !important;
}
.ql-snow.ql-toolbar .ql-formats:first-child .ql-picker.ql-color-picker svg {
    width: auto !important;
    height: auto !important;
    margin-left: auto !important;
}
.ql-snow .ql-picker-label {
    padding-left: 5px;
}
.quillWrapper .ql-snow.ql-toolbar {
    padding: 5px 10px 3px !important;
}
.ql-container.ql-snow {
    border: solid 1px #d8e2e7 !important;
    border-top: none !important;
}
.quillWrapper .ql-toolbar.ql-snow .ql-formats:first-child .ql-picker.ql-header{
  background: transparent !important;
}
.ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg{
  margin-right: 4px;
}
</style>
