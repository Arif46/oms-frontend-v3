<template>
    <section>
        <div class="layout-wrapper layout-navbar-full layout-horizontal layout-without-menu">
            <div class="layout-container">
                <!-- Layout container -->
                <div class="layout-page">
                    <!-- Content wrapper -->
                    <div class="content-wrapper">
                        <!-- Menu -->
                        <!-- All users Menu -->
                            <aside v-if="$store.state.authLoaded && company_id != 14"  id="layout-menu" class="layout-menu-horizontal menu-horizontal menu bg-menu-theme flex-grow-0">
                                <div class="container-xxl d-flex h-100">
                                    <router-link to="/dashboard" class="app-brand-link gap-2" style="text-decoration: none;">
                                            <!-- style="width: 3rem" -->
                                            <div v-if="cn(companyInfo, 'logo_url', null)" class="avatar avatar one">
                                                <img :src="companyInfo.logo_url" alt="Company Logo" class="rounded-circle">
                                            </div>
                                            <!-- <span class="app-brand-text demo menu-text fw-bold" v-html="cn(companyInfo, 'company_name')"></span> -->
                                        </router-link>
                                        <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large ms-auto d-xl-none">
                                            <i class="bx bx-x bx-sm align-middle"></i>
                                        </a>
                                        <ul class="menu-inner" style="list-style:none">
                                            <li class="menu-item2  border-right" v-if="has_permission('permitted')" >
                                                <router-link :to="'/dashboard'" class="menu-link"> <div class="text-bold">Dashboard</div></router-link>
                                            </li>
                                            <li class="menu-item menu-bg"  v-if="has_permission('permitted')">
                                            <router-link  :to="'/own-tasks'" class="menu-link"> <div style="color:#2e2e2e">My Task</div></router-link>
                                            </li>
                                            <li class="menu-item menu-bg">
                                            <router-link  :to="'/meeting/meetings'" class="menu-link"> <div style="color:#2e2e2e">Meeting</div></router-link>
                                            </li>
                                            <li class="menu-item menu-bg" v-if="has_permission('permitted')">
                                            <router-link :to="'/notes'" class="menu-link"> <div style="color:#2e2e2e">Notes</div></router-link>
                                            </li>
                                            <li class="menu-item menu-bg " >
                                            <router-link :to="'/requisitions'" class="menu-link"> <div style="color:#2e2e2e">Requisitions
                                            </div></router-link>
                                            </li>
                                            <div style="margin-left:5px;" class="text-bold">{{cn(auth_user, 'name', '')}}</div>
                                            <li class="nav-item navbar-dropdown dropdown-user dropdown" v-click-outside="close_acc_dropdown">
                                                <a class="nav-link dropdown-toggle hide-arrow" href="javascript:void(0);" data-bs-toggle="dropdown" v-on:click="toggle_acc_dropdown()">
                                                    <div class="avatar avatar-online" :class="avatarStatusClass(cn(currentStatus, 'status', ''))">
                                                        <img v-if="cn(auth_user, 'avatar.exists', null)" :src="auth_user.avatar.url" alt class="rounded-circle" />
                                                        <span class="avatar-initial rounded-circle bg-label-danger" v-else v-html="avatarText(cn(auth_user, 'name', ''))"></span>
                                                    </div>
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu-end oms-left" style="list-style:none;" :class="acc_dropdown_class">
                                                    <li>
                                                        <a class="dropdown-item" href="#">
                                                            <div class="d-flex">
                                                                <div class="flex-shrink-0 me-3">
                                                                    <div class="avatar avatar-online"  :class="avatarStatusClass(cn(currentStatus, 'status', ''))">
                                                                        <img v-if="cn(auth_user, 'avatar.exists', null)" :src="auth_user.avatar.url" alt class="rounded-circle" />
                                                                        <span class="avatar-initial rounded-circle bg-label-danger" v-else v-html="auth_user.avatar.ni"></span>
                                                                    </div>
                                                                </div>
                                                                <div class="flex-grow-1">
                                                                    <span class="fw-semibold d-block lh-1" v-html="limit_str(cn(auth_user, 'name', 'Loading...'), 20)"></span>
                                                                    <small>{{ user_role }}</small>
                                                                </div>
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <div class="dropdown-divider"></div>
                                                    </li>
                                                    <li>
                                                        <router-link class="dropdown-item" to="/user/account">
                                                            <i class="bx bx-user me-2 text-info"></i>
                                                            <span class="align-middle">Account</span>
                                                        </router-link>
                                                    </li>
                                                    <li>
                                                        <div class="dropdown-item d-flex justify-content-between align-items-center">
                                                            <div>
                                                                <span v-if="currentStatus" @click="openStatusModal">
                                                                        {{ statusIcon(currentStatus.status) }}
                                                                        {{ statusLabel(currentStatus.status) }}
                                                                </span>
                                                                <span @click="openStatusModal" v-else>
                                                                    <i class="bx me-2 bx-plus-circle text-primary cursor-pointer"></i> No Status Set
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <router-link class="dropdown-item" to="/logout">
                                                            <i class="bx bx-power-off me-2 text-danger"></i>
                                                            <span class="align-middle">Log Out</span>
                                                        </router-link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <template v-for="(menu, s_index) in list.setting_menu">
                                        
                                                <li class="menu-item menu-bg"  :class="menu_item_classes(menu)"
                                                v-if="menu.permission && has_permission(menu.permission)"
                                                v-on:mouseover="expandAndColapseMenu(menu,true)" v-on:mouseleave="expandAndColapseMenu(menu,false)" v-on:click="toggle_sb_childs(menu)">
                                                
        
                                                    <router-link v-if="menu.url" :to="menu.url" class="menu-link">
                                                        <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                                        <div v-html="menu.label"></div>
                                                    </router-link>
                                                    <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                        <i class="menu-icon tf-icons bx bx-cog" style="font-size:25px;"></i>
                                                    </a>
        
                                                    <ul v-if="menu.childs && menu.childs.length" :class="menu.id =='settings' ? 'menu-sub menu-sub-width':'menu-sub'">
        
                                                        <template v-for="(ch_menu, sm_index) in menu.childs">
        
                                                        <li
                                                            v-if="ch_menu.permission && has_permission(ch_menu.permission)"
                                                            class="menu-item" :class="menu_item_classes(ch_menu)" v-on:mouseover="expandAndColapseMenu(ch_menu, true)" v-on:mouseleave="expandAndColapseMenu(ch_menu, false)" v-on:click="toggle_sb_childs(ch_menu)"  style="list-style-type: none !important">
        
                                                            <router-link v-if="ch_menu.url" :to="ch_menu.url" class="menu-link">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </router-link>
                                                            <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </a>
        
                                                            <ul v-if="ch_menu.childs && ch_menu.childs.length" class="menu-sub" >
                                                            <template v-for="(gch_menu, gsm_index) in ch_menu.childs">
                                                                <li
                                                                    v-if="gch_menu.permission && has_permission(gch_menu.permission)"
                                                                    class="menu-item" :class="menu_item_classes(gch_menu)" v-on:mouseover="expandAndColapseMenu(gch_menu,true)" v-on:mouseleave="expandAndColapseMenu(gch_menu,false)" v-on:click="toggle_sb_childs(gch_menu)"  style="list-style-type: none !important" >
        
                                                                    <router-link v-if="gch_menu.url" :to="gch_menu.url" class="menu-link">
                                                                        <i class="menu-icon tf-icons bx" :class="gch_menu.icon"></i>
                                                                        <div v-html="gch_menu.label"></div>
                                                                    </router-link>
        
                                                                </li>
                                                            </template>
                                                            </ul>
                                                        </li>
                                                        </template>
        
                                                    </ul>
                                                </li>  
                                            </template>
                                            <template v-for="(menu, m_index) in list.sb_menus">
                                        
                                                <li class="menu-item menu-bg"  :class="menu_item_classes(menu)"
                                                v-if="menu.permission && has_permission(menu.permission)"
                                                v-on:mouseover="expandAndColapseMenu(menu,true)" v-on:mouseleave="expandAndColapseMenu(menu,false)" v-on:click="toggle_sb_childs(menu)">
                                                
        
                                                    <router-link v-if="menu.url" :to="menu.url" class="menu-link">
                                                        <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                                        <div v-html="menu.label"></div>
                                                    </router-link>
                                                    <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                        <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                                        <div v-html="menu.label"></div>
                                                    </a>
        
                                                    <ul v-if="menu.childs && menu.childs.length" :class="menu.id =='settings' ? 'menu-sub menu-sub-width':'menu-sub'">
        
                                                        <template v-for="(ch_menu, cm_index) in menu.childs">
        
                                                        <li
                                                            v-if="ch_menu.permission && has_permission(ch_menu.permission)"
                                                            class="menu-item" :class="menu_item_classes(ch_menu)" v-on:mouseover="expandAndColapseMenu(ch_menu, true)" v-on:mouseleave="expandAndColapseMenu(ch_menu, false)" v-on:click="toggle_sb_childs(ch_menu)"  style="list-style-type: none !important">
        
                                                            <router-link v-if="ch_menu.url" :to="ch_menu.url" class="menu-link">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </router-link>
                                                            <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </a>
        
                                                            <ul v-if="ch_menu.childs && ch_menu.childs.length" class="menu-sub" >
                                                            <template v-for="(gch_menu, gcm_index) in ch_menu.childs">
                                                                <li
                                                                    v-if="gch_menu.permission && has_permission(gch_menu.permission)"
                                                                    class="menu-item" :class="menu_item_classes(gch_menu)" v-on:mouseover="expandAndColapseMenu(gch_menu,true)" v-on:mouseleave="expandAndColapseMenu(gch_menu,false)" v-on:click="toggle_sb_childs(gch_menu)" style="list-style-type: none !important" >
        
                                                                    <router-link v-if="gch_menu.url" :to="gch_menu.url" class="menu-link">
                                                                        <i class="menu-icon tf-icons bx" :class="gch_menu.icon"></i>
                                                                        <div v-html="gch_menu.label"></div>
                                                                    </router-link>
        
                                                                </li>
                                                            </template>
                                                            </ul>
                                                        </li>
                                                        </template>
        
                                                    </ul>
                                                </li>  
                                            </template>
                                        </ul>
                                </div>
                            </aside>
                        <!-- All users Menu -->
                        <!-- Company Wise Menu-->
                            <aside v-if="$store.state.authLoaded && company_id == 14" id="layout-menu" class="layout-menu-horizontal menu-horizontal menu bg-menu-theme flex-grow-0">
                                <div class="container-xxl d-flex h-100">
                                    <router-link to="/dashboard" class="app-brand-link gap-2" style="text-decoration: none;">
                                            <!-- style="width: 3rem" -->
                                            <div class="avatar avatar one">
                                                <img :src="cn(companyInfo, 'logo_url')" alt="Company Logo" class="rounded-circle">
                                            </div>
                                            <!-- <span class="app-brand-text demo menu-text fw-bold" v-html="cn(companyInfo, 'company_name')"></span> -->
                                        </router-link>
                                        <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large ms-auto d-xl-none">
                                            <i class="bx bx-x bx-sm align-middle"></i>
                                        </a>
                                        <ul class="menu-inner" style="list-style:none">
                                            <li class="menu-item2 border-right" v-if="has_permission('permitted')" >
                                                <router-link :to="'/dashboard'" class="menu-link"> <div class="text-bold">Dashboard</div></router-link>
                                            </li>
                                            
                                            <template v-for="(menu, m_index) in list.company_menus">
                                        
                                                <li class="menu-item menu-bg" style="margin-left: 10px;"  :class="menu_item_classes(menu)"
                                                v-if="menu.permission && has_permission(menu.permission)"
                                                v-on:mouseover="expandAndColapseMenu(menu,true)" v-on:mouseleave="expandAndColapseMenu(menu,false)" v-on:click="toggle_sb_childs(menu)">
                                                
        
                                                    <router-link v-if="menu.url" :to="menu.url" class="menu-link">
                                                        <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                                        <div v-html="menu.label"></div>
                                                    </router-link>
                                                    <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                        <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                                        <div v-html="menu.label"></div>
                                                    </a>
        
                                                    <ul v-if="menu.childs && menu.childs.length" :class="menu.id =='settings' ? 'menu-sub menu-sub-width':'menu-sub'">
        
                                                        <template v-for="(ch_menu, cm_index) in menu.childs">
        
                                                        <li
                                                            v-if="ch_menu.permission && has_permission(ch_menu.permission)"
                                                            class="menu-item" :class="menu_item_classes(ch_menu)" v-on:mouseover="expandAndColapseMenu(ch_menu, true)" v-on:mouseleave="expandAndColapseMenu(ch_menu, false)" v-on:click="toggle_sb_childs(ch_menu)"  style="list-style-type: none !important">
        
                                                            <router-link v-if="ch_menu.url" :to="ch_menu.url" class="menu-link">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </router-link>
                                                            <a v-else href="javascript:void(0);" class="menu-link menu-toggle">
                                                                <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                                                <div v-html="ch_menu.label"></div>
                                                            </a>
        
                                                            <ul v-if="ch_menu.childs && ch_menu.childs.length" class="menu-sub" >
                                                            <template v-for="(gch_menu, gcm_index) in ch_menu.childs">
                                                                <li
                                                                    v-if="gch_menu.permission && has_permission(gch_menu.permission)"
                                                                    class="menu-item" :class="menu_item_classes(gch_menu)" v-on:mouseover="expandAndColapseMenu(gch_menu,true)" v-on:mouseleave="expandAndColapseMenu(gch_menu,false)" v-on:click="toggle_sb_childs(gch_menu)" style="list-style-type: none !important" >
        
                                                                    <router-link v-if="gch_menu.url" :to="gch_menu.url" class="menu-link">
                                                                        <i class="menu-icon tf-icons bx" :class="gch_menu.icon"></i>
                                                                        <div v-html="gch_menu.label"></div>
                                                                    </router-link>
        
                                                                </li>
                                                            </template>
                                                            </ul>
                                                        </li>
                                                        </template>
        
                                                    </ul>
                                                </li>  
                                            </template>

                                            

                                            <li class="nav-item navbar-dropdown dropdown-user dropdown" v-click-outside="close_acc_dropdown">
                                                <a class="nav-link dropdown-toggle hide-arrow" href="javascript:void(0);" data-bs-toggle="dropdown" v-on:click="toggle_acc_dropdown()">
                                                    <div class="avatar avatar-online">
                                                        <img v-if="cn(auth_user, 'avatar.exists', null)" :src="auth_user.avatar.url" alt class="rounded-circle" />
                                                        <span class="avatar-initial rounded-circle bg-label-danger" v-else v-html="avatarText(auth_user.name)"></span>
                                                    </div>
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu-end oms-left" style="list-style:none;" :class="acc_dropdown_class">
                                                    <li>
                                                        <a class="dropdown-item" href="#">
                                                            <div class="d-flex">
                                                                <div class="flex-shrink-0 me-3">
                                                                    <div class="avatar avatar-online" >
                                                                        <img v-if="cn(auth_user, 'avatar.exists', null)" :src="auth_user.avatar.url" alt class="rounded-circle" />
                                                                        <span class="avatar-initial rounded-circle bg-label-danger" v-else v-html="auth_user.avatar.ni"></span>
                                                                    </div>
                                                                </div>
                                                                <div class="flex-grow-1">
                                                                    <span class="fw-semibold d-block lh-1" v-html="limit_str(cn(auth_user, 'name', 'Loading...'), 20)"></span>
                                                                    <small>{{ user_role }}</small>
                                                                </div>
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <div class="dropdown-divider"></div>
                                                    </li>
                                                    <li>
                                                        <router-link class="dropdown-item" to="/user/account">
                                                            <i class="bx bx-user me-2 text-info"></i>
                                                            <span class="align-middle">Account</span>
                                                        </router-link>
                                                    </li>
                                                    <li>
                                                        <router-link class="dropdown-item" to="/logout">
                                                            <i class="bx bx-power-off me-2 text-danger"></i>
                                                            <span class="align-middle">Log Out</span>
                                                        </router-link>
                                                    </li>
                                                </ul>
                                                
                                            </li>

                                            <div style="margin-right:5px;">{{auth_user.name}}</div>
                                            
                                        </ul>
                                </div>
                            </aside>
                        <!-- Company Wise Menu -->
                        <!-- / Menu -->
                        <!-- Content -->
                        <div class="container-xxl flex-grow-1 container-p-y">
                            <slot></slot>
                        </div>
                        <!--/ Content -->
                        <!-- Footer -->
                        <footer class="content-footer footer bg-footer-theme">
                            <div class="container-fluid d-flex flex-wrap justify-content-between py-2 flex-md-row flex-column">
                            </div>
                        </footer>
                        <!-- / Footer -->
                        <div class="content-backdrop fade"></div>
                    </div>
                    <!--/ Content wrapper -->
                </div>
                <!--/ Layout container -->
            </div>
        </div>

        <!-- Menu -->
        <aside v-if="show_mobile_menu == true" id="layout-menu" :class="toggle_mobile_menu" v-click-outside="close_mobile_menu">
            <div class="container-xxl d-flex h-100">
                    

                <ul class="menu-inner" style="margin-left: -15px;margin-top: 15px;">
                    <template v-for="(menu, m_index) in list.sb_menus">
                        <li class="menu-item" v-if="menu.permission && has_permission(menu.permission)"  :class="mobile_menu_item_classes(menu)"  v-on:click="toggleMobileMenu(menu)">
                            <router-link v-if="menu.url"  :to="menu.url" class="menu-link">
                                <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                <div v-html="menu.label"></div>
                            </router-link>
                            <a v-else href="javascript:void(0)" class="menu-link menu-toggle">
                                <i class="menu-icon tf-icons bx" :class="menu.icon"></i>
                                <div v-html="menu.label"></div>
                            </a>
                            <ul v-if="menu.childs && menu.childs.length" class="menu-sub">
                                <template v-for="(ch_menu, cm_index) in menu.childs">
                                    <li class="menu-item"   v-if="ch_menu.permission && has_permission(ch_menu.permission)" :class="mobile_menu_item_classes(ch_menu)"  v-on:click="toggleMobileMenuc(menu, ch_menu)">
                                        <router-link v-if="ch_menu.url" :to="ch_menu.url" class="menu-link">
                                            <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                            <div v-html="ch_menu.label"></div>
                                        </router-link>
                                        <a v-else href="javascript:void(0)" class="menu-link menu-toggle">
                                            <i class="menu-icon tf-icons bx" :class="ch_menu.icon"></i>
                                            <div v-html="ch_menu.label"></div>
                                        </a>

                                        <ul v-if="ch_menu.childs && ch_menu.childs.length" class="menu-sub">
                                            <template v-for="(gch_menu, gcm_index) in ch_menu.childs">
                                                <li class="menu-item" v-if="gch_menu.permission && has_permission(gch_menu.permission)">
                                                    <router-link v-if="gch_menu.url" :to="gch_menu.url" class="menu-link" style="margin-left: 10px;">
                                                        <div v-html="gch_menu.label"></div>
                                                    </router-link>
                                                </li>
                                            </template>
                                        </ul>

                                    </li>
                                </template>
                            </ul>
                        </li>
                    </template>
                </ul>
            </div>
        </aside>
        <!-- / Menu -->
        <b-modal v-model="statusModal" title="Update Status">
            <b-form-select v-model="statusForm.status">
                <option value="available">🟢 Available</option>
                <option value="busy">🔴 Busy</option>
                <option value="dnd">⛔ Do Not Disturb</option>
                <option value="brb">🟡 Be Right Back</option>
            </b-form-select>
    
            <b-form-textarea
                v-model="statusForm.reason"
                placeholder="Reason (optional)"
                class="mt-3"
            />
            <template #modal-footer>
                <b-button variant="primary" @click="saveActiveStatus">
                    Save
                </b-button>
            </template>
        </b-modal>
    </section>

</template>

<script>

export default {
  name: 'MainLayout',
  data(){
    return {
      list:{
        
        sb_menus:[
            {
                id:'manage_hr',
                label:'<span class="text-uppercase">HR</span>',
                icon:'bx-user',
                url:null,
                expand:false,
                permission: 'show_hr_page',
                active_routes: [],
                childs:[
                      {
                    id:'employees',
                    label:'Employees',
                    icon:'bx bxs-chevron-right',
                    permission: 'show_employee',
                    expand:false,
                    childs:[
                        {
                            id:'employee_list',
                            label:'Employee List',
                            url:'/hr/emp/list',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_employee_list'
                        },
                        {
                            id:'attendance_list',
                            label:'Renconcile Attendance',
                            url:'/hr/emp/attendance',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_attendance_list'
                            // permission: 'role_list',
                        },
                        {
                            id:'advance_attendance_search',
                            label:'Advance Attendance Search',
                            url:'/hr/emp/advance-attendance-search',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_advance_attendance_search'
                            // permission: 'role_list',
                        },
                        {
                            id:'attendance_correction_request',
                            label:'Attendance Correction Request',
                            url:'/hr/emp/attendance-correction-request',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_attendance_list'
                            // permission: 'role_list',
                        },
                        {
                            id:'emp_assets_allocation',
                            label: 'Employees Assets Allocation',
                            url:'/hr/emp/assets-allocation',
                            icon: 'bx bxs-chevron-right',
                            permission: 'employees_assets_allocation'
                        }
                    ]
                },


                 {
                    id:'leave',
                    label:'Leave',
                    icon:'bx bxs-chevron-right',
                    permission: 'show_employee',
                    expand:false,
                    childs:[
                         {
                            id:'leave_application',
                            label:'Application',
                            url:'/hr/emp/leave-applications',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_employee_list'
                        },

                        {
                            id:'leave_report',
                            label:'Report',
                            url:'/hr/emp/leave-report',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_employee_list'
                        },

                        {
                            id:'leave_setup',
                            label:'Setup',
                            url:'/settings/leave-setup',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_attendance_list'
                            // permission: 'role_list',
                        },
                    ]
                },
                {
                    id:'recruitments',
                    label:'Recruitments',
                    //url:'/configs/recruitments',
                    icon:'bx bxs-chevron-right',
                    permission: 'show_hr_recruitments',
                    expand:false,
                    childs:[
                        {
                            id:'job_vacancy',
                            label:'Job Vacancy',
                            url:'/hr/recruitments/jobs',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_job_vacancy'
                        },
                        // {
                        //     id:'job_applicants',
                        //     label:'Job Applicants',
                        //     url:'/hr/job-applicants',
                        //     icon:'bx bxs-chevron-right',
                        // }
                    ]
                },
                // {
                //     id:'minutes',
                //     label:'Meetings Minutes',
                //     //url:'/configs/recruitments',
                //     icon:'bx bxs-chevron-right',
                //     permission: 'show_hr_recruitments',
                //     expand:false,
                //     childs:[
                //         {
                //             id:'meetings_minutes',
                //             label:'Meetings Minutes',
                //             url:'/hr/meetings',
                //             icon:'bx bxs-chevron-right',
                //             permission: 'show_job_vacancy'
                //         },
                //     ]
                // },
                {
                    id:'assessment',
                    label:'Assessment',
                    icon:'bx bxs-chevron-right',
                    permission: 'show_hr_page',
                    expand:false,
                    childs:[
                        {
                            id:'assessment_forms',
                            label:'Assessment Forms',
                            url:'/hr/assessment/forms',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_hr_page'
                        },
                        {
                            id:'assign_forms',
                            label:'Assign Form',
                            url:'/hr/assessment/employee-assign-list',
                            icon:'bx bxs-chevron-right',
                            permission: 'show_hr_page'
                        }
                    ]
                },

                ]
            },

              {
                id:'manage_hr_salary',
                label:'SALARY',
                icon:'bx-dollar',
                url:null,
                expand:false,
                permission: 'show_salary_sheet',
                active_routes: [],
                childs:[

                // {
                //     id:'payroll-head',
                //     label:'Payroll Head',
                //     url:'/settings/payroll-head',
                //     icon:'',
                //     permission: 'show_hr_page',
                //     expand:false,
                  
                // },

                {
                    id:'payment-create',
                    label:'Salary Sheet',
                    url:'/settings/salary-sheet',
                    icon:'',
                    permission: 'hr_salary_sheet',
                    expand:false,
                },

                {
                    id:'payment-receipt',
                    label:'Payment Receipt',
                    url:'/settings/payment-receipt',
                    icon:'',
                    permission: 'hr_payment_receipt',
                    expand:false,
                },

                 


              
                ]
            },
           
            {
                id:'manage_task',
                label:'Task',
                icon:'bx-task',
                url:null,
                expand:false,
                permission: 'manage_tasks',
                active_routes: [],
                childs:[
                    {
                        id:'ladder',
                        label:'Ladder Board',
                        url:'/ladders/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'show_task_ladder'
                    },
                    {
                        id:'ladder',
                        label:'Task Timeline Report',
                        url:'/ladders/user-report',
                        icon:'bx bxs-chevron-right',
                        permission: 'show_task_ladder'
                    },
                   {
                       id:'ladder',
                       label:'Task Status Report',
                       url:'/ladders/task-status-report',
                       icon:'bx bxs-chevron-right',
                       permission: 'show_task_ladder'
                    },
                    {
                        id:'Archive ladder',
                        label:'Archived Ladder Board',
                        url:'/archive/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'show_task_ladder'
                    },
                ]
            },
            {
                id:'crm',
                label:'CRM',
                icon:'bxs-pie-chart-alt-2',
                url:null,
                expand:false,
                permission: 'manage_crm',
                active_routes: [],
                childs:[
                    {
                        id:'leads',
                        label:'Leads',
                        url:'/crm/lead/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                    {
                        id:'survey_list',
                        label:'Survey List',
                        url:'/crm/survey/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                    {
                        id:'newsletters',
                        label:'Newsletters',
                        url:'/crm/newsletter/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                ]
            },
            {
                id:'accounts',
                label:'Accounts',
                icon:'bx-credit-card',
                url:null,
                expand:false,
                permission: 'show_accounts',
                active_routes: [],
                childs:[
                    {
                        id:'Account Dashboard',
                        label:'Account Dashboard',
                        url:'/account/dashboard',
                        icon:'bx bxs-chevron-right',
                        permission: 'account_dashboard'
                    },
                    {
                        id:'bank',
                        label:'Bank Info',
                        url:'/accounts/bank/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'bank_list'
                    },
                    {
                        id:'invoice',
                        label:'Invoice',
                        url:'/accounts/invoice/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'account_invoice_list'
                    },
                    {
                        id:'employee_bank_list',
                        label:'Employee Bank List',
                        url:'/accounts/employee-bank-list',
                        icon:'bx bxs-chevron-right',
                        permission: 'emp_bank_list'
                    }, {
                        id:'Expense',
                        label:'Expense List',
                        url:'/accounts/transaction/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'acc_expense_list'
                    }, {
                        id:'tsn-report',
                        label:'Balance Sheet',
                        url:'/accounts/transaction/report',
                        icon:'bx bxs-chevron-right',
                        permission: 'acc_balance_sheet'
                    }, {
                        id:'ledger-balance',
                        label:'Account Balance',
                        url:'/accounts/transaction/balance',
                        icon:'bx bxs-chevron-right',
                        permission: 'acc_balance'
                    }, {
                        id:'ledger-balance',
                        label:'Asset Management',
                        url:'/asset/asset-list',
                        icon:'bx bxs-chevron-right',
                        permission: 'acc_asset_management'
                    },
                    {
                        id:'email_template',
                        label:'Email Template',
                        url:'/email/email-list',
                        icon:'bx bxs-chevron-right',
                        permission: 'acc_email_template',
                    }
                ]
            },
            {
                id:'leave',
                label:'Leave',
                icon:'bx-money',
                url:null,
                expand:false,
                permission: 'leave',
                active_routes: [],
                childs:[
                    {
                        id:'application',
                        label:'Leave Application',
                        url:'/emp/leave-applications',
                        icon:'bx bxs-chevron-right',
                        permission: 'leave'
                    },
                    // {
                    //     id:'wfh-application',
                    //     label:'WFH Application',
                    //     url:'/emp/wfh-applications',
                    //     icon:'bx bxs-chevron-right',
                    //     permission: 'leave'
                    // },
                    // {
                    //     id:'leave_report',
                    //     label:'Leave Report',
                    //     url:'/emp/leave-report',
                    //     icon:'bx bxs-chevron-right',
                    //     permission: 'leave'
                    // },
                   
                ]
            },
        ],
        company_menus:[

            {
                id:'crm',
                label:'CRM',
                icon:'bxs-pie-chart-alt-2',
                url:null,
                expand:false,
                permission: 'manage_crm',
                active_routes: [],
                childs:[
                    {
                        id:'leads',
                        label:'Leads',
                        url:'/crm/lead/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                    {
                        id:'survey_list',
                        label:'Survey List',
                        url:'/crm/survey/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                    {
                        id:'newsletters',
                        label:'Newsletters',
                        url:'/crm/newsletter/list',
                        icon:'bx bxs-chevron-right',
                        permission: 'permitted'
                    },
                ]
            }
        ],
        setting_menu:[
            {
                id:'settings',
                label:'Settings',
                icon:'bx-cog',
                url:null,
                expand:false,
                permission: 'manage_settings',
                active_routes: [],
                childs:[
                    {
                        id:'org_settings',
                        label:'Company',
                        // url:'/settings/company',
                        icon:'bx bxs-chevron-right',
                        expand:false,
                        permission: 'manage_organization',
                        childs:[
                            {
                                id:'company_profile',
                                label:'Profile',
                                url:'/settings/company/profile',
                                // icon:'bx bxs-chevron-right',
                                expand:false,
                                permission: 'manage_organization'
                            },
                            {
                                id:'services',
                                label:'Services',
                                url:'/settings/company/services',
                                // icon:'bx bxs-chevron-right',
                                expand:false,
                                permission: 'manage_organization'
                            }
                        ]
                    },
                    {
                        id:'org_offices',
                        label:'Offices',
                        url:'/settings/office',
                        icon:'bx bxs-chevron-right',
                        permission: 'manage_office'
                        //permission: 'role_list',
                    },
                    // {
                    //     id:'EarlyLeaveReason',
                    //     label:'Early Leave Reasons',
                    //     url:'/settings/early-leave-reason',
                    //     icon:'bx bxs-chevron-right',
                    //     permission: 'permitted',
                    // },
                    {
                        id:'department_list',
                        label:'Departments',
                        url:'/settings/departments',
                        icon:'bx bxs-chevron-right',
                        permission: 'manage_department'
                        //permission: 'role_list',
                    },
                    {
                        id:'designation_list',
                        label:'Designations',
                        url:'/settings/designations',
                        icon:'bx bxs-chevron-right',
                        permission: 'manage_designation'
                        //permission: 'role_list',
                    },
                    {
                        id:'role_and_permissions',
                        label:'Roles & Permissions',
                        url:'/settings/roles-and-permissions',
                        icon:'bx bxs-chevron-right',
                        permission: 'manage_role_permission'
                        //permission: 'role_list',
                    },
                    {
                        id:'user_list',
                        label:'User List',
                        url:'/settings/user-list',
                        icon:'bx bxs-chevron-right',
                        permission: 'manage_user'
                    },
                     {
                        id:'payroll_settings',
                        label:'Payroll Head',
                        icon:'bx bxs-chevron-right',
                         url:'/settings/payroll-head',
                        expand:false,
                        permission: 'manage_payroll',
                       
                    },

                    {
                        id:'company_heads',
                        label:'Account Head',
                        icon:'bx bxs-chevron-right',
                         url:'/settings/company-head',
                        expand:false,
                        permission: 'manage_payroll',
                       
                    },
                    {
                        id:'yearly_holidays',
                        label:'Yearly Holidays',
                        url:'/hr/yearly-holidays',
                        icon:'bx bxs-chevron-right',
                        permission: 'show_yearly_holidays',
                    },
                    {
                        id:'company_currency',
                        label:'Company Currency',
                        url:'/accounts/company-currency',
                        icon:'bx bxs-chevron-right',
                        permission: 'company_currency'
                    }
                    // {
                    //     id:'email_template',
                    //     label:'Email Template',
                    //     url:'/email/email-list',
                    //     icon:'bx bxs-chevron-right',
                    //     permission: 'show_yearly_holidays',
                    // },
                ]
            }
        ]
      },
      flag:{
        show_acc_dropdown: false
      },
      user_role: 'User',
      show_mobile_menu:false,
      statusForm: {
        status: '',
        reason: ''
    },
      statusModal: false,
      currentStatus: '',
    }
  },
  methods: {
    avatarStatusClass(status) {
        switch(status) {
        case 'available':
            return 'avatar-available';
        case 'busy':
            return 'avatar-busy';
        case 'dnd':
            return 'avatar-dnd';
        case 'brb':
            return 'avatar-brb';
        default:
            return '';
        }
    },
    openStatusModal() {
        if (this.currentStatus && this.currentStatus.status) {
            this.statusForm.status = this.currentStatus.status;
            this.statusForm.reason = this.currentStatus.reason || '';
        } 
        this.statusModal = true;
    },
    statusLabel(status) {
        return {
            available: 'Available',
            busy: 'Busy',
            dnd: 'Do not disturb',
            brb: 'Be right back'
        }[status]
    },
    statusIcon(status) {
        switch(status) {
            case 'available':
            return '🟢'
            case 'busy':
            return '🔴'
            case 'dnd':
            return '⛔'
            case 'brb':
            return '🟡'
            default:
            return ''
        }
    },
    expandAndColapseMenu (menu,con) {
        if (con){
            menu.expand = true
        } else{
            menu.expand = false
        }
    },
    toggleMobileMenu (menu){
        menu.expand =! menu.expand;
    },
    toggleMobileMenuc (menu, ch_menu){
        menu.expand = false;
        ch_menu.expand =! ch_menu.expand;
    },
    toggle_acc_dropdown: function(){
      var ref=this;
      ref.flag.show_acc_dropdown=!ref.flag.show_acc_dropdown;
    },
    close_acc_dropdown: function(){
      this.flag.show_acc_dropdown=false;
    },
    toggle_sb_childs: function(row){
      row.expand=!row.expand;
    },
    menu_item_classes: function(row){

        var ref=this;
        var route_path=ref.$route.path
        var route_name = ref.$route.name
        // console.log('route_name', route_name)
        var classes='';

        if (row.class) {
            classes += row.class;
        }

        if(row.url && route_path==row.url){
            classes += ' active';
        }else if(row.childs){

            var childs_urls=row.childs.map(each=>{
                return each.url;
            });

            if(childs_urls.includes(route_path)) classes +=' active';

        }

        if (row.active_routes && row.active_routes.length) {
            var route_matched = row.active_routes.find(item => item == route_name)
            if (route_matched) {
                classes += ' active';
            }
        }

        if(row.expand) classes+=' open';

        // if(row.id=='settings') classes+=' ms-auto me-5';
        // if(row.id=='settings') classes+=' ms-auto';

        return classes;

    },
    mobile_menu_item_classes: function(row){

        var ref=this;
        var route_path=ref.$route.path
        var route_name = ref.$route.name
        // console.log('route_name', route_name)
        var classes='';

        if (row.class) {
            classes += row.class;
        }

        if(row.url && route_path==row.url){
            classes += ' active';
        }else if(row.childs){

            var childs_urls=row.childs.map(each=>{
                return each.url;
            });

            if(childs_urls.includes(route_path)) classes +=' active';

        }

        if (row.active_routes && row.active_routes.length) {
            var route_matched = row.active_routes.find(item => item == route_name)
            if (route_matched) {
                classes += ' active';
            }
        }

        if(row.expand) classes+=' open';

        // if(row.id=='settings') classes+=' ms-auto me-5';
        if(row.id=='settings') {
            // classes+=' ms-auto';
            var classes =  classes.replace('settings_menus', '');
        }


        return classes;

    },
    fetch_auth_user_info: async function(){
        let ref=this;
        let jq=ref.jq();
        let url=ref.apiUrl('api/v1/client/ajax/get_auth_user_info');
        try {
            let res=await jq.get(url);
            ref.user_role=res.data.user_role;
        }catch(error){
           console.log(error);
        }
    },
    get_current_set_active_status: async function(){
        let ref=this;
        let jq=ref.jq();
        let url=ref.apiUrl('api/v1/client/ajax/get-current-set-status');
        try {
            let res=await jq.get(url);
            ref.currentStatus = res.data.data;
        }catch(error){
           console.log(error);
        }

    },
    saveActiveStatus: async function(){
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/store_current_active_status');
        try {
            let res = await jq.post(url, {
                status: ref.statusForm.status,
                reason: ref.statusForm.reason
            });
            ref.alert(res.msg);
            await ref.get_current_set_active_status();
            ref.statusModal = false;
        } catch(error){
            console.log(error);
        }
    },
    open_mobile_menu:function(){
        var jq=this.jq();
        jq('html').addClass('light-style layout-menu-fixed layout-menu-expanded');
        this.show_mobile_menu=true;
    },
    close_mobile_menu:function(){
        if(this.show_mobile_menu){
            var jq=this.jq();
            jq('html').removeClass('light-style layout-menu-fixed layout-menu-expanded');
            this.show_mobile_menu=false;
        }
    }

  },
  computed:{
    auth_user: function(){
      return this.cn(this.$store.state, 'site.auth_user', null);
    },
    acc_dropdown_class: function(){
      return this.flag.show_acc_dropdown?'show':'';
    },
    toggle_mobile_menu:function(){
        if(this.show_mobile_menu){
            return 'layout-menu menu menu-vertical bg-menu-theme';
        }else{
            return 'layout-menu-horizontal menu-horizontal  menu bg-menu-theme flex-grow-0';
        }
    },
    companyInfo: function () {
        return this.$store.state.site.company
    },
    company_id: function () {
        return this.cn(this.$store.state, 'site.company.id', null);
    }
  },
    created: function (){

        this.setup_urls();
        this.fetch_auth_user_info();
        this.get_current_set_active_status();
        var jq=this.jq();
        jq('html').removeClass('light-style layout-menu-fixed layout-menu-expanded');
        
    }

}
</script>

<style scoped>
.layout-navbar-fixed .layout-wrapper:not(.layout-without-menu) .layout-page {
  padding-top: 64px !important;
}
.bg-menu-theme .menu-sub > .menu-item > .menu-link:before {
    content: "";
    position: absolute;
    left: 1.4375rem;
    width: 0rem;
    height: 0rem;
}

.layout-horizontal .bg-menu-theme .menu-inner > .menu-item, .layout-horizontal .bg-menu-theme .menu-inner > .menu-item > .menu-link:hover {
    text-decoration: none;
}
.menu-horizontal .menu-sub .menu-link {
    text-decoration: none !important;
}

.settings_menus .menu-sub .menu-sub {
    position: absolute;
    left: -100%;
    top: 0;
    width: 100%;
}
.settings_menus .menu-toggle::after {
    content: "";
    position: absolute;
    top: 50%;
    display: none;
    width: 0.45em;
    height: 0.45em;
    border: 1.5px solid;
    border-bottom: 0;
    border-left: 0;
    transform: translateY(-50%) rotate(45deg);
}
.btn-xs-custom {
    padding: 0.35rem 0.5rem
}
.text-body {
    color:rgb(65, 65, 65)!important;
    font-size: 12px !important;
}
.fw-semibold {
    font-weight: 600 !important;
}
small, .small {
    font-size: 75%!important;
}
.badge {
    padding: 0.3em 0.85em!important;
    font-size: 0.7em!important;
}
.font-size-12{
    font-size: 12px !important;
}
.text-black{
    color: black !important;
}
.box-shadow-unset{
    box-shadow:unset!important;
}
.menu-horizontal .menu-item .menu-link {
    padding: 0.3rem calc(1.25rem - 0.0625rem);
}
.menu-horizontal .menu-item .menu-toggle::after {
    right: 0.5rem;
}
.menu-horizontal .menu-sub-width {
    width: 10rem;
}
.menu-sub .menu-item .menu-link {
    padding-left: 0.5rem!important;
}
.table th {
    color: rgb(255, 255, 255)!important;
}
.card-header{
    color: black!important;
}
.b-sidebar > .b-sidebar-header {
    color: black!important;
}
label.form-label {
    color: black!important;
}
.bg-label-primary {
    background-color: #13426C!important;
    color: #fff !important;
}
.bg-menu-theme, .menu-horizontal {
    background-color: #e9f3ff !important;
}
.bg-menu-theme .menu-link, .bg-menu-theme .menu-horizontal-prev, .bg-menu-theme .menu-horizontal-next {
    color: #13426C;
}
.menu-horizontal .menu-inner {
    overflow: inherit !important;
    height: 80px;
    align-items: center;
}
.bg-success {
    background-color: #28C76F !important;
}
.oms-pagination{
    float: right;
}
.table-number-of-row{
    margin-top: 7px; position: absolute;
}
.oms-left{
    top: 47px;
    position: absolute;
}
.menu-inner .menu-link{
    text-decoration: none;
}
@media only screen and (max-width: 600px) {
    .oms-mc{
        text-align: center;
    }
    .table-number-of-row{
        margin-top: unset; position: unset;
    }
    .oms-md-2{
        margin-bottom: .75rem;
    }
    .oms-list-group{
        width: 97%;
    }
    .oms-mt-2{
        margin-top: 1.5rem;
    }
    .oms-pagination{
        float: unset;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        margin-bottom: 1.5rem;
    }
    .oms-left{
        left: 0px;
    }
}
/* mobile */

/* mobile */

.border-right{
    border-right: 2px solid!important;
    border-radius: inherit !important;
}
.rounded-circle{
    border:2px solid #C8D1E1;
}
.menu-bg{
    background: #ffffff;
    border: 1px solid #ccc;
}
.bg-menu-theme.menu-horizontal .menu-inner > .menu-item.active > .menu-link{
    background-color:  #13426C!important;
    color:#ffffff;
}
.menu-horizontal .menu-sub{
    background:#13426C!important;
}
.menu-item2{
    padding: 0px 10px;
}
.table{
    background: #ffffff;
    border-radius: 10px;
}
.vue-treeselect__option--highlight{
    background:red!important;
}
.breadcrumb-wrapper {
  background-color: #f8f9fa;
  padding: 10px 16px;
  border-radius: 6px;
}
.header-quicklinks{
  overflow: inherit !important;
  height: 64px;
  align-items: center;
  gap: 8px;
}
.menu-item2{
  padding: 0 12px;
  display:flex;
  align-items:center;
}
.menu-item2 .menu-link.quick-link > div{
  color:#022241;
  font-weight: 600;
  font-size: 14px;
}
.menu-item2.border-right{
  border-right: 2px solid #BFD3EA!important;
  border-radius: 0 !important;
  margin-right: 12px;
  padding-right: 16px;
}
.menu-horizontal .menu-inner{ overflow: inherit !important; height: 80px; align-items: center; }
.menu-horizontal .menu-item .menu-link{ padding: 0.3rem 1rem; }
.menu-horizontal .menu-item .menu-toggle::after{ right: .5rem; }
.menu-sub .menu-item .menu-link{ padding-left: .5rem!important; }
.page-item:not(.first,.last,.next,.prev,.previous)
 {
    background-color: #ffffff !important;
}
.cursor-pointer {
  cursor: pointer;
}

.status-indicator {
  font-size: 14px;
  font-weight: 500;
}

.avatar-status::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid #fff;
}

/* Status colors */
.avatar-available::after {
    background-color: #39da8a; /* green */
}

.avatar-busy::after {
    background-color: #ea5455; /* red */
}

.avatar-dnd::after {
    background-color: #8f5252; /* dark */
}

.avatar-brb::after {
    background-color: #ff9f43; /* yellow */
}
</style>