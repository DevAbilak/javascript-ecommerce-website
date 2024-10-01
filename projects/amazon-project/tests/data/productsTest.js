import {Product, Clothing, Appliance} from "../../data/products.js";

describe('test suite: testing products.js', () => {
  describe('test suite: product class', () => {
    let testObj1;
  
    beforeEach(() => {
      testObj1 = new Product({
        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        image: "images/products/athletic-cotton-socks-6-pairs.jpg",
        name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
        rating: {
          stars: 4.5,
          count: 87
        },
        priceCents: 1090,
        keywords: [
          "socks",
          "sports",
          "apparel"
        ]
      });
    });
  
    it('all properties are correct', () => {
      expect(testObj1.id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(testObj1.image).toEqual('images/products/athletic-cotton-socks-6-pairs.jpg');
      expect(testObj1.priceCents).toEqual(1090);
      expect(testObj1.rating.stars).toEqual(4.5);
      expect(testObj1.rating.count).toEqual(87);
    });
  
    it('all methods are correct', () => {
      expect(testObj1.getStarsUrl()).toEqual(`images/ratings/rating-45.png`);
      expect(testObj1.getPrice()).toEqual('$10.90');
      expect(testObj1.extraInfoHTML()).toEqual('');
    });
  });
  
  describe('test suite: clothing class', () => {
    let testObj2;
  
    beforeEach(() => {
      testObj2 = new Clothing({
        id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
        image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
        name: "Adults Plain Cotton T-Shirt - 2 Pack",
        rating: {
          stars: 4.5,
          count: 56
        },
        priceCents: 799,
        keywords: [
          "tshirts",
          "apparel",
          "mens"
        ],
        type: "clothing",
        sizeChartLink: "images/clothing-size-chart.png"
      });
    });
  
    it('all properties are correct', () => {
      expect(testObj2.id).toEqual('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
      expect(testObj2.image).toEqual('images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg');
      expect(testObj2.priceCents).toEqual(799);
      expect(testObj2.rating.stars).toEqual(4.5);
      expect(testObj2.rating.count).toEqual(56);
      expect(testObj2.sizeChartLink).toEqual('images/clothing-size-chart.png');
    });
  
    it('all methods are correct', () => {
      expect(testObj2.getStarsUrl()).toEqual(`images/ratings/rating-45.png`);
      expect(testObj2.getPrice()).toEqual('$7.99');
      expect(testObj2.extraInfoHTML()).toContain('size chart');
    });
  });
  
  describe('test suite: appliance class', () => {
    let testObj3;
  
    beforeEach(() => {
      testObj3 = new Appliance({
        id: "54e0eccd-8f36-462b-b68a-8182611d9add",
        image: "images/products/black-2-slot-toaster.jpg",
        name: "2 Slot Toaster - Black",
        rating: {
          stars: 5,
          count: 2197
        },
        priceCents: 1899,
        keywords: [
          "toaster",
          "kitchen",
          "appliances"
        ],
        type: "appliance",
        instructionsLink: "images/appliance-instructions.png",
        warrantyLink: "images/appliance-warranty.png"
      });
    });
  
    it('all properties are correct', () => {
      expect(testObj3.id).toEqual('54e0eccd-8f36-462b-b68a-8182611d9add');
      expect(testObj3.image).toEqual('images/products/black-2-slot-toaster.jpg');
      expect(testObj3.priceCents).toEqual(1899);
      expect(testObj3.rating.stars).toEqual(5);
      expect(testObj3.rating.count).toEqual(2197);
      expect(testObj3.instructionsLink).toEqual('images/appliance-instructions.png');
      expect(testObj3.warrantyLink).toEqual('images/appliance-warranty.png');
    });
  
    it('all methods are correct', () => {
      expect(testObj3.getStarsUrl()).toEqual(`images/ratings/rating-50.png`);
      expect(testObj3.getPrice()).toEqual('$18.99');
      expect(testObj3.extraInfoHTML()).toContain('Instructions');
      expect(testObj3.extraInfoHTML()).toContain('Warranty');
    });
  });
});

