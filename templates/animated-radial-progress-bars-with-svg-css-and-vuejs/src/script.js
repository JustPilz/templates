var app = new Vue({
	el: '#app',
	data: {
		percent: 50
	},
  methods: {
    randomNumber() {
      this.percent = Math.floor(Math.random() * (100 - 1 + 1)) + 1;
    }
  },
  computed: {
    circle() {
      return ((this.percent / 100) * 100 * Math.PI) + ',9999';
    }
  }
});