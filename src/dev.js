import Vue from 'vue';
import helperMixin from './lib/helper_mixin.js';
import App from './App.vue';

// import VueQuillEditor from 'vue-quill-editor'

// import 'quill/dist/quill.core.css'
// import 'quill/dist/quill.snow.css'
// import 'quill/dist/quill.bubble.css'

// Vue.use(VueQuillEditor)

Vue.mixin(helperMixin);

new Vue({
  // store,
  el: "#app",
  render: function(h){
    return h(App);
  }
});

