<template>
    <section>
      <main-layout>
        <div class="breadcrumb-wrapper mb-2">
          <span class="text-secondary text-bold-600 pl-2">Note <i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">List</span>
        </div>
        <div class="card mb-3">
           <div id="card-notes-form" style="background:#fff">
          <div class="row gx-2 p-3" v-for="(row, index) in notes_form" :key="index" >
              <div class="col-6">
                <input type="text" class="form-control" placeholder="Note Description..." v-model="row.note">
              </div>
              <div class="col-4">
                <input type="text" class="form-control" placeholder="Note URL" v-model="row.url">
              </div>
              <div class="col-1">
                <button class="btn btn-label-secondary btn-sm btn-sm-custom btn-block" v-on:click="save_notes()">
                  <i class="fa fa-rocket fa-lg mr-1"></i>
                  Save
                </button>
              </div>
              <div class="col-1">
                <button class="btn btn-label-warning btn-sm btn-sm-custom mr-2 btn-block" v-on:click="cancel_notes_form()">
                  Clear
                </button>
              </div>
          </div>
          </div>
        </div>
        <div class="card mb-3">
          <div class="card-body" style="padding: 0.9rem;border-radius: 5px;">
              <div class="form-row mt-1">

                  <div class="col-md-3 col-6 oms-md-2">
                      <input type="text" class="form-control" placeholder="Search by note" v-model="filter_query.note"/>
                  </div>

                  <div class="col-md-3 col-6 oms-md-2">
                      <input type="text" class="form-control" placeholder="Search by URL" v-model="filter_query.url"/>
                  </div>

                  <div class="col-md-3 col-6 oms-md-2">
                    <flat-pickr :config="config" class="form-control" id="flat-picker-custom" v-model="filter_query.date" placeholder="Select Date"></flat-pickr>
                  </div>
                  
                  <div class="col-md-3 col-sm-6 text-right">
                      <div class="form-row">
                        <div class="col"></div>
                          <div class="col">
                              <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" v-on:click="apply_filter()">
                                <i class="fa fa-search"></i>
                                  Search</button>
                          </div>
                          <div class="col">
                              <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                              v-on:click="reset_filter()">Clear</button>
                          </div>
                          <!-- <div class="col-md-2 col-2 text-right">
                            <span class="fa-stack hand" v-tooltip="'Add Notes'" v-on:click="show_notes_form()">
                              <i class="fa fa-circle fa-stack-2x btn-add-note-circle"></i>
                              <i class="fa fa-plus fa-stack-1x text-white"></i>
                            </span>
                          </div> -->
                      </div>
                  </div>
              </div>
          </div>
        </div>

        <!-- <div class="row own-tasks"> -->
        <div class="card  box-shadow-unset general-notes-table" style="padding:5px;background:#EFEFEF">
          <div class="mx-3 mt-2 text-end" >
            <div class="btn-group btn-group-sm" role="group" aria-label="Basic radio toggle button group">
              <input type="radio" class="btn-check" name="notes_view" id="notes_view_list" autocomplete="off" v-model="notes_view" value="list"/>
              <label class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" for="notes_view_list" v-tooltip="'List View'">
                <i class="fa fa-th-list" aria-hidden="true"></i>
              </label>

              <input type="radio" class="btn-check" name="notes_view" id="notes_view_grid" autocomplete="off" v-model="notes_view" value="grid"/>
              <label class="btn btn-label-danger btn-block btn-sm btn-sm-custom" for="notes_view_grid" v-tooltip="'Grid View'">
                <i class="fa fa-th" aria-hidden="true"></i>
              </label>
            </div>
          </div>

          <div v-if="notes_view=='grid'" class="row m-1" >

            <div class="col-md-3 gx-3" v-for="(chunk, chunk_index) in sliceIntoChunks(list, 3)" :key="chunk_index">

              <div class="notes-grid-card rounded border mb-3" v-for="(row, index) in chunk" :key="index" :class="chunk_index%2?'grid-even-bg':'grid-odd-bg'">
                <div class="p-2 lh-sm">
                  <span class="d-font-size" v-html="row.note"></span>
                </div>                
                <div class="text-end">
                  <div class="actions-holder">
                    <span  class="fa-stack hand" v-tooltip="dDate(row.created_at)">
                      <i class="fa fa-circle fa-stack-2x text-f1f1"></i>
                      <i class="fa fa-clock-o fa-stack-1x fa-inverse text-info"></i>
                    </span>
                    <a v-if="row.url" :href="row.url" target="_blank">
                      <span  class="fa-stack hand" :title="'Go to: '+row.url">
                        <i class="fa fa-circle fa-stack-2x text-f1f1"></i>
                        <i class="fa fa-external-link fa-stack-1x fa-inverse text-primary"></i>
                      </span>
                    </a>
                    <span class="fa-stack hand" v-on:click="delete_note(row)">
                      <i class="fa fa-circle fa-stack-2x text-f1f1"></i>
                      <i class="fa fa-trash-o fa-stack-1x fa-inverse text-danger"></i>
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          <div v-if="notes_view=='list'" class="col-sm-12 mt-3">
              <div class="text-wrap wait-me">
                  <table class="table table-striped table-sm table-hover wait-me">
                      <thead class="table-light">
                          <tr class="bg-color">
                              <!-- <th class="text-center">SL</th> -->
                              <th>Note</th>
                              <th class="text-center">Actions</th>
                          </tr>
                      </thead>
                      <tbody class="table-border-bottom-0">
                          <tr v-if="list === null">
                              <td class="text-center text-warning" colspan="7">Loading data...</td>
                          </tr>
                          <tr v-else-if="list && !list.length">
                              <td class="text-center text-danger" colspan="7">Found no data</td>
                          </tr>
                          <tr v-else class="table_row" v-for="(item, index) in list" :key="index" style="position: relative;">

                              <!-- <td class="text-center align-middle d-font-size">
                                {{ page_sl(notes, index) }}
                              </td> -->

                              <td class="align-middle" style="padding: 10px">                                  
                                <span class="d-font-size" v-html="item.note"></span>
                                <a v-if="item.url" :href="item.url" class="border rounded-pill bg-f1f1 d-font-size hand ms-1 px-2 py-0 d-inline-block" style="text-decoration: none;" :title="item.url" target="_blank">
                                  Go to URL
                                  <i class="fa fa-external-link" aria-hidden="true"></i>
                                </a>
                              </td>

                              <td class="text-center align-middle" width="10%">
                                <div class="icon-hover" @click="delete_note(item)">
                                    <i class="fa fa-trash-o text-danger"></i>
                                </div>
                              </td>                                

                          </tr>
                      </tbody>
                  </table>
              </div>
          </div>

          <div class="col-sm-12 mb-3 mt-2">
            <div class="row">
              <div class="col-md-6 col-12 oms-mc">
                <div class="dataTables_info table-number-of-row">{{ pagination_str(notes) }}</div>
              </div>
              <div class="col-md-6 col-12 oms-mc oms-mt-2 oms-md-2">
                <b-pagination v-if="notes" size="sm oms-pagination" v-model="notes.current_page" pills
                :per-page="notes.per_page" :total-rows="notes.total" @input="get_general_note_list">
                </b-pagination>
              </div>
            </div>
          </div>

        </div>
        <!-- </div> -->
        
      </main-layout>
    </section>
  </template>
  <script>
  import MainLayout from './Partials/MainLayout.vue';
  import Treeselect from "@riophae/vue-treeselect";
  // import the styles
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";
  import moment from 'moment';
  import { BPagination } from "bootstrap-vue";

  import Swal from 'sweetalert2';
  
  export default {
    name: 'GeneralNotes',
    components:{
      MainLayout,
      Treeselect,
      BPagination,
    },
    data(){
      return{
        list: null,
        config: {
          dateFormat: 'd M Y',
          mode: 'range' 
        },
        notes: null,
        filter_query:{
          note:'',
          url:'',
          date:''
        },
        flag:{
          task_user_updated: false,
          show_notes_form: false
        },
        notes_form:[
          {
            note:'',
            url:''
          }
        ],
        notes_view: 'grid'
      }
    },
    computed: {
    },
    methods: {
      get_general_note_list: async function(page=1){

        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/get_general_notes');
        let jq=ref.jq();

        ref.wait_me('.general-notes-table');

        let qstr=Object.assign({
          page: page
        }, this.filter_query);

        try {

            let res=await jq.get(url, qstr);
            ref.notes = res.data.notes;
            ref.list = res.data.notes.data;

        }catch(error){
            ref.alert(ref.err_msg(error), 'error');            
        }finally{
            ref.wait_me('.general-notes-table', 'hide');
        }

      },
      apply_filter: async function(){

        await this.get_general_note_list();

      },
      reset_filter: async function(){

        this.filter_query.note='';
        this.filter_query.url='';
        this.filter_query.date='';
        await this.get_general_note_list();

      },
      change_task_status: function(task){

        let ref=this;
        this.active_task=task;
        let progress_status=task.progress_status?task.progress_status:'Pending';

        Swal.fire({
          title: 'Update task status',
          input: 'radio',
          inputValue: progress_status,
          inputOptions: {
            'Pending':'Pending', 'Ongoing':'Ongoing', 'Completed':'Completed'
          },
          showCancelButton: true,
          confirmButtonText: 'Change Status',
          customClass: {
            confirmButton: 'btn btn-sm-custom btn-label-secondary',
            cancelButton: 'btn btn-sm-custom btn-secondary'
          }
        }).then((result) => {
          console.log(result);
          if (result.isConfirmed){
            ref.confirm_change_task_status(task, result.value);
          }
        });

      },
      show_notes_form: function(){
        this.flag.show_notes_form=true;
      },
      add_notes_row: function(){

        this.notes_form.push({
          note:'',
          url:''
        });

      },
      cancel_notes_form: function(){

        this.notes_form=[{
          note:'',
          url:''
        }];

        this.flag.show_notes_form=false;

      },
      save_notes: async function(){

        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/save_general_notes');
        let jq=ref.jq();

        ref.wait_me("#card-notes-form");

        let form_data={
          notes_form: ref.notes_form
        };
        
        try {
            let res=await jq.post(url, form_data);
            this.get_general_note_list();
            ref.cancel_notes_form();
            ref.alert(res.msg);
        } catch (error) {
          ref.alert(ref.err_msg(error), "error");
        }finally{
          ref.wait_me("#card-notes-form", "hide");
        }

      },
      delete_note: function(note){

        let ref=this;

        Swal.fire({
          title: 'Delete Confirmation?',
          text: "Press 'Delete' to confirm.",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#aaa',
          confirmButtonText: 'Delete'
        }).then((result)=>{
          if (result.isConfirmed){
            ref.confirm_delete_note(note);
          }
        });

      },
      confirm_delete_note: async function(note){

        let ref=this;
        let jq=this.jq();
        let url=ref.apiUrl('api/v1/client/ajax/delete_general_note');

        let form_data={
          note_id: note.id
        }

        try {
          let res=await jq.post(url, form_data);
          ref.alert(res.msg);
          ref.get_general_note_list();
        }catch(error){
          ref.alert(ref.err_msg(error), 'error');
        }

      },
      sliceIntoChunks: function(arr, chunkSize) {

        if(!arr || !arr.length){
          return [];
        }
        
        chunkSize=Math.ceil(arr.length/4);

        const res = [];

        for(let i = 0; i < arr.length; i += chunkSize) {
            const chunk = arr.slice(i, i + chunkSize);
            res.push(chunk);
        }

        return res;

      }
    },
    created: function(){
      this.setup_urls();
    },
    mounted: function(){
      this.get_general_note_list();
    }
  }
  </script>

  
  <style scoped>

  .table_row:hover .table_action{
      margin-top: 4px;
      display:block;
  }
  
  .bg-color{
    background-color:#F3F4F4;
  }

  .table td {
      padding: 0.25rem 0.5rem;
  }
  /* .table th {
      padding: 0.25rem 0.5rem;
  } */
  .table_row:hover .table_tags_icon{
      display:block;
      cursor: pointer;
      display: inline-block;
      border-radius: 6px;
      box-shadow:  0 1px 10px #00000040;
      border: 0.6px dashed #aeacb0;
      padding: 0.2em 0.3em;
      background: white;
      color: #aeacb0;
      font-size:10px;
      margin-left:5px;
  }
  .table_row:hover .table_project_icon{
      display:block;
      cursor: pointer;
      display: inline-block;
      border-radius: 6px;
      box-shadow:  0 1px 10px #00000040;
      border: 0.6px dashed #aeacb0;
      padding: 0.2em 0.3em;
      background: white;
      color: #aeacb0;
      font-size:10px;
      margin-left:5px;
  }
  .table_row:hover .table_edit_icon{
      display:block;
      cursor: pointer;
      display: inline-block;
      border-radius: 6px;
      box-shadow:  0 1px 10px #00000040;
      border: 0.6px dashed #aeacb0;
      padding: 0.2em 0.3em;
      background: white;
      color: #aeacb0;
      font-size:10px;
      margin-left:5px;
  }
  .table_row:hover .table_description_icon{
      display:block;
      cursor: pointer;
      display: inline-block;
      border-radius: 6px;
      box-shadow:  0 1px 10px #00000040;
      border: 0.6px dashed #aeacb0;
      padding: 0.2em 0.3em;
      background: white;
      color: #aeacb0;
      font-size:10px;
      margin-left:5px;
  }

  .flatpickr-input[readonly] {
      cursor: pointer;
      display: none !important;
  }  

  .table-responsive{
    min-height: 400px !important;
  }

#flat-picker-custom{
  display: block !important;
}

.btn-add-note-circle{
  color: #fdac41;
}

.actions-holder{
  border: 0.5px solid #d4d8dd;
  display: inline-block;
  border-radius: 20px 0px 0px 22px;
  padding: 2px;
  padding-right: 16px;
  border-right: none;
  margin-bottom: 10px;
  background-color: #fcfcfc;
  /* box-shadow: 1px 2px 3px #f1f1f1; */
}

.grid-odd-bg{
  background-color: rgba(242, 230, 255, 1);
}
.grid-even-bg{
  background-color: rgba(102, 235, 153, 0.25);
  /* background-color: rgba(255, 247, 209, 1); */
}
</style>
  