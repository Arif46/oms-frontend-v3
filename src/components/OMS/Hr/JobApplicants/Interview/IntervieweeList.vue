<template>
    <div class="table-responsive text-nowrap">
        <table class="table">
            <thead>
                <tr>
                    <th>SL#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody class="table-border-bottom-0">
                <tr v-if="list === null">
                <td class="text-center text-warning" colspan="5">Loading data...</td>
                </tr>
                <tr v-else-if="list && !list.length">
                <td class="text-center text-danger" colspan="5">Found no data</td>
                </tr>
            </tbody>
        </table>
        <b-pagination
        class="mt-1 mr-1"
        align="right"
        v-model="pagination.currentPage"
        pills
        :per-page="pagination.perPage"
        :total-rows="pagination.totalRows"
        @input="searchData"
        >
        </b-pagination>
    </div>
</template>

<script>
export default {
    data(){
        return{
            list: []
        }
    }
}
</script>

<style>

</style>