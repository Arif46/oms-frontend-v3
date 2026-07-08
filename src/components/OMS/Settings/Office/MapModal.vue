<template>
  <div class="map">
      <iframe width="100%" height="370" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" :src="'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s' + lat + ',' + lan + '!6i15'"></iframe>
      <!-- <iframe width="100%" height="370" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" :src="'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s' + '23.75655085' + ',' + '90.38994542017286' + '!6i15'"></iframe> -->
    </div>
</template>
<script>
export default {
  name: 'FormLayout',
  props: ['latitude', 'longitude'],
  data () {
    return {
      showInfo: false,
      lat: this.latitude,
      lan: this.longitude
    }
  }
}
</script>
