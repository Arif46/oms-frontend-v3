<template>
  <div style="width: 85%">
    <VueSlickCarousel :arrows="true" v-bind="settings">
      <!-- <div>1</div>
        <div>2</div>
        <div>3</div> -->

      <div v-for="(item, index) in items" :key="item.id">
        <div  class=" rounded p-3 py-2 mx-2 cursor-pointer" :class="getBgColor(index, item)" @click="openModal(item)">
          <div>{{ formatDate(item.m_date) }}</div>
          <div>{{ item.title }}</div>
        </div>
      </div>
    </VueSlickCarousel>
  </div>
</template>
<script>
import VueSlickCarousel from "vue-slick-carousel";
import "vue-slick-carousel/dist/vue-slick-carousel.css";
import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";

export default {
  name: "MyComponent",
  props: ["items"],
  data() {
    return {
      settings: {
        dots: false, // Show dots navigation
        focusOnSelect: true, // Enables focusing on selected slides
        infinite: true, // Loop the carousel infinitely
        speed: 500, // Transition speed of 500ms
        slidesToShow: 2, // Shows 3 slides at a time
        slidesToScroll: 2, // Scrolls 3 slides at a time
        touchThreshold: 5, // Touch sensitivity threshold 
      },
    };
  },
  methods:{
     formatDate(dateString) {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date);
    },
     getBgColor(index, item) {
      switch (index) {
        case 0:
          return 'bg-danger bg-gradient';    // Dark Red for 1st item
        case 1:
          return 'bg-warning bg-gradient';   // Light Red for 2nd item
        case 2:
          return 'bg-primary bg-gradient'; // Dark Yellow for 3rd item
        case 3:
          return 'bg-info bg-gradient';// Light Yellow for 4th item
        case 4:
          return 'bg-secondary bg-gradient'; // Light Green for 5th item
        default:
          return 'bg-dark bg-gradient';     // Default background for others
      }
    },
    openModal(item){
         this.$emit('statusUpdate', item)
    }
  },
  mounted() {
    console.log(this.items);
  },
  components: { VueSlickCarousel },
};
</script>
