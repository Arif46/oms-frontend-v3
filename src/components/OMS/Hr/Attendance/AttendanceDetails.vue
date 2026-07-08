<template>
    <sidebar-modal :title="'Check In-Out Details'" :width="'500px'">

        <div class="text-nowrap">
            <table class="table wait-me">
                <thead class="table-light">
                    <tr>
                        <th class="text-white">SL#</th>
                        <th class="text-white">Entry Point</th>
                        <th class="text-white">Check Time</th>
                        <th class="text-white">Status</th>
                    </tr>
                </thead>
                <tbody class="table-border-bottom-0">
                    <tr v-if="employeeAttendances && !employeeAttendances.length">
                        <td class="text-center text-danger" colspan="6">Found no data</td>
                    </tr>
                    <tr v-else v-for="(attendance, aIndex) in employeeAttendances" :key="aIndex">
                        <td>{{aIndex + 1}}</td>
                        <td>
                            <span v-if="attendance.entry_point === 100">
                                <i class="fa fa-desktop"></i>
                                <small class="ml-2">Computer</small>
                            </span>
                            <span v-else-if="attendance.entry_point === 200">
                                <i class="fa fa-mobile"></i>
                                <small class="ml-2">Mobile</small>
                            </span>
                            <span v-else-if="attendance.entry_point === 300">
                                <i class="fa fa-tablet"></i>
                                <small class="ml-2">Tablet</small>
                            </span>
                            <span v-else v-html="attendance.entry_point"></span>
                        </td>
                        <td>
                            <span v-if="attendance.attendance_datetime"
                                v-html="dTime(attendance.attendance_datetime)"></span>
                            <span class="badge rounded-pill ml-1"
                                :class="attendance.attendance_type === 'In' ? 'bg-label-success' : 'bg-label-danger'"
                                v-html="attendance.attendance_type"></span>
                        </td>
                        <td>
                            <span v-if="attendance.attendance_status"
                                :class="`badge rounded-pill bg-${attendance.attendance_status.color_name}`"
                                v-html="attendance.attendance_status.name"></span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

    </sidebar-modal>
</template>

<script>
import SidebarModal from '../../SidebarModal.vue';

export default {
    name: 'AttendanceDetails',
    props: ['employeeAttendances'],
    components: {
        SidebarModal
    },
    data() {
        return {

        }
    },
    methods: {
    }
}
</script>
