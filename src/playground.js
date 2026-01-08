const { MenuItem, Entree, Dessert, printDescriptions } = require('./restaurant-system');
const { Payment, CreditCardPayment, PayPalPayment, processPayments } = require('./payment-system');

// ------------------------------------
// --------- Restaurant System --------
// ------------------------------------

const testRestaurant = () => {
  const menu = [
    new Entree('Grilled Salmon', 24, 'fish'),
    new Dessert('Chocolate Cake', 8, false),
    new MenuItem('House Salad', 12),
  ];
  printDescriptions(menu);
};

// Uncomment this line to test the function.
// testRestaurant();

// ------------------------------------
// ---------- Payment System ----------
// ------------------------------------

const testPayment = () => {
  const payments = [
    new CreditCardPayment(250, 'Tech Store', '1234-5678-9012-3456'),
    new PayPalPayment(75, 'Online Course', 'user@email.com'),
    new Payment(100, 'Acme Corp'),
  ];

  const total = processPayments(payments);
  console.log(`Total amount processed: $${total}`);
};

// Uncomment this line to test the function.
testPayment();

// class Media {
//   constructor(title) {
//     this.title = title;
//   }
//   play() {
//     return `Playing media: ${this.title}`;
//   }
// }

// class Song extends Media {
//   constructor(title, artist) {
//     super(title);
//     this.artist = artist;
//   }

//   play() {
//     return `♪ Playing song "${this.title}" by ${this.artist}`;
//   }
// }

// class Podcast extends Media {
//   constructor(title, host) {
//     super(title);
//     this.host = host;
//   }
//   play() {
//     return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
//   }
// }

// class Video extends Media {
//   constructor(title) {
//     super(title);
//   }

//   play() {
//     return `🎬 Playing Video "${this.title}"`
//   }
// }

// const playlist = [
//   new Song("Thriller", "Michael Jackson"),
//   new Podcast("CodeNewbie", "Saron Yitbarek"),
//   new Media("voice-memo.mp3"),
//   new Video(`https://www.youtube.com/watch?v=dQw4w9WgXcQ`),
// ];

// playlist.forEach((item) => {
//   if (item instanceof Song) {
//     console.log(item.play());
//   } else if (item instanceof Podcast) {
//     console.log(item.play());
//   } else if (item instanceof Video) {
//     console.log(item.play());
//   } else {
//     console.log(item.play());
//   }
// });