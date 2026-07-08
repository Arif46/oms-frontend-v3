<template>
    <div id="app">
        <TreeChart :json="treeViewData" :class="{landscape: landscape }"/>
    </div>
</template>

<script>
import TreeChart from "./TreeChart.vue";

export default {
    components: {
        TreeChart
    },
    props: ['treeViewData', 'landscape'],
    data() {
        return {
            // landscape: [1],
            // treeData: {
            //     name: 'root',
            //     image_url: "https://static.refined-x.com/static/avatar.jpg",
            //     class: ["rootNode"],
            //     children: [
            //         {
            //             name: 'children1',
            //             image_url: "https://static.refined-x.com/static/avatar.jpg"
            //         },
            //         {
            //             name: 'children2',
            //             image_url: "https://static.refined-x.com/static/avatar.jpg",
            //             children: [
            //                 {
            //                     name: 'grandchild',
            //                     image_url: "https://static.refined-x.com/static/avatar.jpg"
            //                 },
            //                 {
            //                     name: 'grandchild2',
            //                     image_url: "https://static.refined-x.com/static/avatar.jpg"
            //                 },
            //                 {
            //                     name: 'grandchild3',
            //                     image_url: "https://static.refined-x.com/static/avatar.jpg"
            //                 }
            //             ]
            //         },
            //         {
            //             name: 'children3',
            //             image_url: "https://static.refined-x.com/static/avatar.jpg"
            //         }
            //     ]
            // }
        }
    }
}
</script>

<style>
    #app {
        font-family: 'Avenir', Helvetica, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-align: center;
        color: #2c3e50;
    }
    #app .avat{border-radius: 2em;border-width:2px;}
    #app .name{font-weight:700;}
    #app .rootNode .name{
        color: red;
    }
    .node .person {
        z-index: 2;
        width: auto;
        overflow: hidden;
    }
</style>