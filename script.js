(() => {
  'use strict';

  /* ============================================================
     1. PRODUCT CATALOG & BRAND DATA
     ============================================================ */
  const CATEGORIES = {
    CLASSIC: 'Classic',
    FRUIT: 'Fruit',
    SPECIAL: 'Special',
  };

  const VOLUME_OPTIONS = ['500 ml', '1 L'];

  const PACK_DISCOUNTS = {
    3: 8,
    6: 15,
  };

  const SERIES_DESCRIPTIONS = {
    Classic:
      'Everyday plant-based versatility — smooth, wholesome milk alternatives made for morning chai, coffee, cereal, cooking, and daily routines without stretching your budget.',
    Fruit:
      'Smoothie-friendly and energy-focused — vibrant, naturally sweet fruit-flavoured plant milks crafted for post-workout refreshment, quick pick-me-ups, and bright everyday sipping.',
    Special:
      'Cafe-style, smooth, and indulgent — rich plant-based blends crafted for frothy lattes, chilled pours, and cosy everyday treats completely free from dairy.',
  };

  const PRODUCTS = [
    // Classic
    {
      id: 1,
      name: 'Soy Milk',
      category: CATEGORIES.CLASSIC,
      price: 55,
      price1L: 100,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#f5e6c8%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#e8d5a8%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#536B43%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#536B43%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#536B43%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#536B43%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8C%BF%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3ESoy%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#536B43%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'A smooth, mild everyday classic — Soy Milk blends effortlessly into morning tea, coffee, cereal, and home cooking with a clean, comforting finish.',
      bestseller: false,
    },
    {
      id: 2,
      name: 'Peanut Milk',
      category: CATEGORIES.CLASSIC,
      price: 60,
      price1L: 110,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#dfc9a0%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#c8a87a%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#7a5c38%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#7a5c38%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#7a5c38%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#7a5c38%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%A5%9C%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EPeanut%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#7a5c38%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Subtly nutty and wonderfully creamy, Peanut Milk brings rich, roasted depth to shakes, porridge, smoothies, or a chilled glass on its own.',
      bestseller: false,
    },
    {
      id: 3,
      name: 'Oat Milk',
      category: CATEGORIES.CLASSIC,
      price: 75,
      price1L: 135,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#f0d97a%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#e0c060%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#a07c20%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#a07c20%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#a07c20%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#a07c20%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8C%BE%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EOat%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#a07c20%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Creamy, oaty, and gently sweet — Oat Milk steams smoothly for chai and coffee while working seamlessly in overnight oats and everyday recipes.',
      bestseller: true,
    },
    {
      id: 4,
      name: 'Coconut Milk',
      category: CATEGORIES.CLASSIC,
      price: 80,
      price1L: 145,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#d4f0d4%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#b8e0b0%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#3a7a3a%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#3a7a3a%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#3a7a3a%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#3a7a3a%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%A5%A5%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#1a4a1a%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#1a4a1a%22%3ECoconut%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#1a4a1a%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#3a7a3a%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#1a4a1a%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#1a4a1a%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Lightly tropical and velvety smooth, Coconut Milk adds delicate sweetness to iced coffees, smoothies, curries, and everyday desserts.',
      bestseller: false,
    },
    {
      id: 5,
      name: 'Almond Milk',
      category: CATEGORIES.CLASSIC,
      price: 120,
      price1L: 215,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#f8ead4%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#f0d8b4%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#c08040%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#c08040%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#c08040%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#c08040%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8C%B0%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EAlmond%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#c08040%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Light, crisp, and delicately nutty — Almond Milk is a timeless plant-based staple ideal for lattes, cereal bowls, and refreshing chilled pours.',
      bestseller: true,
    },

    // Fruit
    {
      id: 6,
      name: 'Banana Milk',
      category: CATEGORIES.FRUIT,
      price: 110,
      price1L: 195,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#fff0a0%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#ffe040%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#b08000%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#b08000%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#b08000%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#b08000%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8D%8C%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EBanana%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#b08000%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3EFRUIT%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Naturally creamy with cheerful ripe banana flavour — a smoothie-friendly favourite made for busy mornings, gym bags, and energy-focused snacking.',
      bestseller: true,
    },
    {
      id: 7,
      name: 'Strawberry Milk',
      category: CATEGORIES.FRUIT,
      price: 120,
      price1L: 215,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#ffc0d8%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#ff80b0%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#c0005a%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#c0005a%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#c0005a%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#c0005a%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8D%93%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#6a0030%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#6a0030%22%3EStrawberry%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#6a0030%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#c0005a%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#6a0030%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3EFRUIT%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#6a0030%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Bursting with bright strawberry sweetness, this playful pink plant milk turns post-workout hydration and afternoon breaks into a refreshing treat.',
      bestseller: false,
    },
    {
      id: 8,
      name: 'Mango Milk',
      category: CATEGORIES.FRUIT,
      price: 130,
      price1L: 235,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#ffe0a0%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#ffb840%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#c06000%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#c06000%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#c06000%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#c06000%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%A5%AD%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#5a2800%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#5a2800%22%3EMango%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#5a2800%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#c06000%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#5a2800%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3EFRUIT%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#5a2800%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Tropical, vibrant, and golden — Mango Milk pairs luscious ripe mango notes with a silky plant-based body for smoothies or chilled sipping.',
      bestseller: false,
    },

    // Special
    {
      id: 9,
      name: 'Vanilla Milk',
      category: CATEGORIES.SPECIAL,
      price: 90,
      price1L: 165,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#fff8e0%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#f8e8b8%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#a08030%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#a08030%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#a08030%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#a08030%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8C%B8%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EVanilla%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#a08030%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ESPECIAL%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Warm, smooth, and delicately sweet — Vanilla Milk delivers cafe-style comfort whether poured into iced espresso, warm cocoa, or a tall glass.',
      bestseller: false,
    },
    {
      id: 10,
      name: 'Chocolate Milk',
      category: CATEGORIES.SPECIAL,
      price: 95,
      price1L: 170,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#c8906a%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#7a3c18%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#5a2000%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#5a2000%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#5a2000%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#5a2000%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8D%AB%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#fff0e8%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#fff0e8%22%3EChocolate%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#fff0e8%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#5a2000%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#fff0e8%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ESPECIAL%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#fff0e8%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Rich, velvety, and deeply indulgent — Chocolate Milk satisfies sweet cravings with smooth cocoa richness and zero dairy.',
      bestseller: true,
    },
    {
      id: 11,
      name: 'Matcha Milk',
      category: CATEGORIES.SPECIAL,
      price: 110,
      price1L: 195,
      image: 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#c0e8b0%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#80c870%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#2a6a20%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#2a6a20%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#2a6a20%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#2a6a20%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8D%B5%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#1a3a10%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#1a3a10%22%3EMatcha%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#1a3a10%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#2a6a20%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#1a3a10%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ESPECIAL%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#1a3a10%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      description:
        'Earthy, smooth, and cafe-inspired — Matcha Milk pairs vibrant green tea character with a creamy plant-based finish for calm focus any time of day.',
      bestseller: false,
    },
  ];

  const CATEGORY_CARDS = [
    {
      label: CATEGORIES.CLASSIC,
      emoji: '🌾',
      desc: 'Everyday essentials — Soy, Peanut, Oat, Coconut & Almond Milk.',
      bg: '#ebf3e6',
      accent: '#536B43',
    },
    {
      label: CATEGORIES.FRUIT,
      emoji: '🍓',
      desc: 'Smoothie-friendly blends — Banana, Strawberry & Mango Milk.',
      bg: '#fce6ef',
      accent: '#E94C91',
    },
    {
      label: CATEGORIES.SPECIAL,
      emoji: '✨',
      desc: 'Cafe-style indulgence — Vanilla, Chocolate & Matcha Milk.',
      bg: '#FFF8ED',
      accent: '#49332D',
    },
  ];

  const WHY_CARDS = [
    {
      icon: '💸',
      title: 'Budget-Friendly Pricing',
      desc: 'Starting at just ₹55, Udderless makes plant-based milk accessible for students, hostels, and everyday families.',
    },
    {
      icon: '🌱',
      title: '100% Dairy & Lactose-Free',
      desc: 'Completely free from dairy and lactose across all 11 flavours — simple, plant-based goodness for daily routines.',
    },
    {
      icon: '🥛',
      title: '11 Exciting Flavours',
      desc: 'Switch effortlessly between Classic everyday staples, vibrant Fruit blends, and smooth cafe-style Special treats.',
    },
    {
      icon: '📦',
      title: 'Convenient Pack Builder',
      desc: 'Mix and match your favourite cartons into a custom Pack of 3 or Pack of 6 tailored to your week.',
    },
  ];

  const SERIES_ABOUT_DATA = [
    {
      emoji: '🌾',
      name: 'Classic Series',
      color: '#ebf3e6',
      accent: '#536B43',
      desc: 'Soy, Peanut, Oat, Coconut, and Almond Milk — everyday plant-based staples for morning tea, coffee, cereal, and daily recipes, starting at ₹55.',
    },
    {
      emoji: '🍓',
      name: 'Fruit Series',
      color: '#fce6ef',
      accent: '#E94C91',
      desc: 'Banana, Strawberry, and Mango Milk — vibrant, smoothie-friendly, and energy-focused plant milks crafted for post-workout refreshment and quick snacks.',
    },
    {
      emoji: '✨',
      name: 'Special Series',
      color: '#FFF8ED',
      accent: '#49332D',
      desc: 'Vanilla, Chocolate, and Matcha Milk — smooth, cafe-style indulgent blends made for chilled pours and cosy dairy-free moments.',
    },
  ];

  const CHANNELS = [
    { icon: '🏪', label: 'Retail Stores', desc: 'Supermarkets, campus marts, and neighbourhood grocery shelves.' },
    { icon: '⚡', label: 'Quick Commerce & Online', desc: 'Fast online storefronts and quick-delivery apps for busy schedules.' },
    { icon: '☕', label: 'B2B Partnerships', desc: 'Cafes, fitness studios, gyms, and college canteens.' },
    { icon: '🏠', label: 'Local & Hostel Access', desc: 'Hostels, PGs, and student community hubs for easy everyday reach.' },
  ];

  const TEAM_MEMBERS = [
    {
      name: 'Priyanshu Sharma',
      title: 'Co-Founder & CEO',
      icon: '🚀',
      initials: 'PS',
      bio: 'Turned a bold college vision into Udderless. Priyanshu leads overall strategy, operations, and our mission to make plant-based milk accessible to all.',
    },
    {
      name: 'Arnav Chakrawarti',
      title: 'Co-Founder & CTO',
      icon: '💻',
      initials: 'AC',
      bio: 'Arnav architected the digital platform from the ground up and keeps the online experience as smooth and effortless as our milk.',
    },
    {
      name: 'Rudransh Bhatnagar',
      title: 'Brand & Design Lead',
      icon: '🎨',
      initials: 'RB',
      bio: 'Rudransh shapes the playful, friendly visual identity that makes Udderless stand out—believing great design makes great food feel even better.',
    },
  ];

  const CONTACT_SUBJECTS = [
    'General Inquiry',
    'Product Questions',
    'Sample Request',
    'Business / B2B Inquiry',
    'Feedback',
    'Other',
  ];

  const CONTACT_FAQS = [
    {
      q: 'Sample Inquiries',
      a: 'Curious to try Classic, Fruit, or Special cartons at your campus or home? Select "Sample Request".',
    },
    {
      q: 'Café, Gym & College B2B',
      a: 'Interested in stocking Udderless in canteens, cafés, or hostels? Reach out via email or phone.',
    },
    {
      q: 'Product Support',
      a: 'Questions about pack sizes (500 ml / 1 L) or flavour availability? We are happy to help.',
    },
  ];

  /* ============================================================
     2. PRICING & CATALOG HELPERS
     ============================================================ */
  const getById = (id) => PRODUCTS.find((p) => p.id === Number(id));
  const getBestsellers = () => PRODUCTS.filter((p) => p.bestseller);
  const getRelated = (product) =>
    PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const getProductPrice = (product, volume = '500 ml') =>
    volume === '1 L' ? (product.price1L ?? product.price) : product.price;

  const getPackDiscountRate = (packSize) =>
    packSize === 6 ? 0.15 : packSize === 3 ? 0.08 : 0;

  /** Computes bundle pricing and integer rupee savings for Build Your Own Pack. */
  function calculatePackPricing(items, packSize, volume = '500 ml') {
    const discountRate = getPackDiscountRate(packSize);
    const discountPercent = Math.round(discountRate * 100);
    const originalPrice = items.reduce((sum, item) => sum + getProductPrice(item, volume), 0);
    const discountAmount = items.length > 0 ? Math.round(originalPrice * discountRate) : 0;
    const finalPackPrice = originalPrice - discountAmount;
    return { originalPrice, discountRate, discountPercent, discountAmount, finalPackPrice };
  }

  /**
   * Computes cart totals with automatic tiered bundle discounts on individual
   * bottles (>=3: 8%, >=6: 15%) without double-discounting custom packs.
   */
  function calculateCartTotals(cart) {
    let cartCount = 0;
    let individualCount = 0;
    let eligibleSubtotal = 0;
    let customPackSubtotal = 0;
    let customPackSavings = 0;

    cart.forEach((item) => {
      const qty = Number(item.quantity) || 0;
      const unitPrice = Number(item.price) || 0;
      cartCount += qty;
      if (item.isCustomPack) {
        customPackSubtotal += unitPrice * qty;
        customPackSavings += Number(item.discountAmount || 0) * qty;
      } else {
        individualCount += qty;
        eligibleSubtotal += unitPrice * qty;
      }
    });

    const subtotalBeforeAutoDiscount = eligibleSubtotal + customPackSubtotal;

    let autoDiscountRate = 0;
    let autoDiscountPercent = 0;
    let autoDiscountLabel = '';

    if (individualCount >= 6) {
      autoDiscountRate = 0.15;
      autoDiscountPercent = 15;
      autoDiscountLabel = 'Bundle Discount (15% Off — 6+ Packs)';
    } else if (individualCount >= 3) {
      autoDiscountRate = 0.08;
      autoDiscountPercent = 8;
      autoDiscountLabel = 'Bundle Discount (8% Off — 3+ Packs)';
    }

    const autoDiscountAmount =
      eligibleSubtotal > 0 ? Math.round(eligibleSubtotal * autoDiscountRate) : 0;
    const finalPayableTotal = subtotalBeforeAutoDiscount - autoDiscountAmount;
    const totalSavings = customPackSavings + autoDiscountAmount;

    return {
      cartCount,
      individualCount,
      eligibleSubtotal,
      customPackSubtotal,
      customPackSavings,
      subtotalBeforeAutoDiscount,
      autoDiscountRate,
      autoDiscountPercent,
      autoDiscountLabel,
      autoDiscountAmount,
      finalPayableTotal,
      totalSavings,
      cartOriginalTotal: finalPayableTotal + totalSavings,
      remainingFor8: individualCount > 0 && individualCount < 3 ? 3 - individualCount : 0,
      remainingFor15: individualCount >= 3 && individualCount < 6 ? 6 - individualCount : 0,
    };
  }

  /* ============================================================
     3. PERSISTENT CART & APP STATE
     ============================================================ */
  const CART_KEY = 'udderless_cart';
  const ORDERS_KEY = 'udderless_orders';

  function normalizeCartItem(item) {
    if (!item || typeof item.quantity !== 'number' || item.quantity < 1) return null;
    if (!item.isCustomPack) return item;

    const packSize =
      item.packSize ||
      (Array.isArray(item.packItems) && item.packItems.length) ||
      (String(item.size).includes('6') ? 6 : 3);
    const volume = item.volume || (String(item.size).includes('1 L') ? '1 L' : '500 ml');
    const itemsList =
      Array.isArray(item.packItems) && item.packItems.length === packSize
        ? item.packItems
        : null;

    const originalPrice =
      item.originalPrice ??
      item.originalSubtotal ??
      (itemsList
        ? itemsList.reduce((sum, p) => sum + Number(p.price || 0), 0)
        : Number(item.price || 0));

    const discountRate = getPackDiscountRate(packSize);
    const discountPercent = Math.round(discountRate * 100);
    const discountAmount = Math.round(originalPrice * discountRate);
    const finalPackPrice = originalPrice - discountAmount;

    return {
      ...item,
      size: `Pack of ${packSize} · ${volume}`,
      packSize,
      volume,
      originalPrice,
      originalSubtotal: originalPrice,
      discountRate,
      discountPercent,
      discountAmount,
      finalPackPrice,
      finalPrice: finalPackPrice,
      price: finalPackPrice,
    };
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.map(normalizeCartItem).filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  let cart = loadCart();
  let lastBadgeCount = calculateCartTotals(cart).cartCount;

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues cleanly
    }
    updateCartBadge();
  }

  function summarizePackFlavours(items) {
    const counts = new Map();
    items.forEach((item) => {
      counts.set(item.name, (counts.get(item.name) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => (count > 1 ? `${count}× ${name}` : name))
      .join(', ');
  }

  function addItemToCart(product, quantity = 1, size = '500 ml') {
    const safeQty = Math.max(1, Math.floor(Number(quantity) || 1));
    const unitPrice = getProductPrice(product, size);
    const key = `${product.id}-${size}`;
    const existing = cart.find((i) => i.key === key);

    if (existing) {
      existing.quantity += safeQty;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        image: product.image,
        price: unitPrice,
        size,
        quantity: safeQty,
        category: product.category,
      });
    }
    saveCart();
  }

  function addCustomPackToCart(items, packSize, volume = '500 ml') {
    if (!Array.isArray(items) || items.length !== packSize) return;
    const { originalPrice, discountRate, discountPercent, discountAmount, finalPackPrice } =
      calculatePackPricing(items, packSize, volume);

    const packKey = `custom-pack-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    cart.push({
      key: packKey,
      id: packKey,
      name: `Custom Pack of ${packSize}`,
      image: items[0]?.image || 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20300%22%20width=%22200%22%20height=%22300%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3ClinearGradient%20id=%22g%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%220%%22%20stop-color=%22#f0d97a%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset=%22100%%22%20stop-color=%22#e0c060%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3Cfilter%20id=%22sh%22%20x=%22-5%%22%20y=%22-5%%22%20width=%22110%%22%20height=%22110%%22%3E%0A%20%20%20%20%20%20%3CfeDropShadow%20dx=%220%22%20dy=%223%22%20stdDeviation=%224%22%20flood-color=%22#00000030%22/%3E%0A%20%20%20%20%3C/filter%3E%0A%20%20%3C/defs%3E%0A%0A%20%20%3C!--%20carton%20body%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%22240%22%20rx=%2212%22%20ry=%2212%22%20fill=%22url(#g)%22%20filter=%22url(#sh)%22/%3E%0A%0A%20%20%3C!--%20top%20flap%20highlight%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2230%22%20width=%22160%22%20height=%2230%22%20rx=%2212%22%20ry=%2212%22%20fill=%22#a07c20%22%20opacity=%220.9%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2248%22%20width=%22160%22%20height=%2212%22%20fill=%22#a07c20%22%20opacity=%220.9%22/%3E%0A%0A%20%20%3C!--%20bottom%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22244%22%20width=%22160%22%20height=%2226%22%20rx=%220%22%20ry=%220%22%20fill=%22#a07c20%22%20opacity=%220.15%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22256%22%20width=%22160%22%20height=%2214%22%20rx=%220%22%20ry=%2212%22%20fill=%22#a07c20%22%20opacity=%220.25%22/%3E%0A%0A%20%20%3C!--%20brand%20stripe%20--%3E%0A%20%20%3Crect%20x=%2220%22%20y=%2288%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%20%20%3Crect%20x=%2220%22%20y=%22186%22%20width=%22160%22%20height=%224%22%20fill=%22#E94C91%22%20opacity=%220.6%22/%3E%0A%0A%20%20%3C!--%20emoji%20/%20icon%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22148%22%20text-anchor=%22middle%22%20font-size=%2252%22%20font-family=%22serif%22%3E%F0%9F%8C%BE%3C/text%3E%0A%0A%20%20%3C!--%20UDDERLESS%20wordmark%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%2282%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2215%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%20letter-spacing=%222%22%3EUDDERLESS%3C/text%3E%0A%0A%20%20%3C!--%20product%20name%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22174%22%20text-anchor=%22middle%22%20font-family=%22Georgia,serif%22%20font-size=%2216%22%0A%20%20%20%20%20%20%20%20font-weight=%22bold%22%20fill=%22#49332D%22%3EOat%20Milk%3C/text%3E%0A%0A%20%20%3C!--%20tagline%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22204%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%228%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.75%22%20letter-spacing=%220.5%22%3EMilk%20Without%20the%20Moo.%3C/text%3E%0A%0A%20%20%3C!--%20series%20badge%20--%3E%0A%20%20%3Crect%20x=%2258%22%20y=%22212%22%20width=%2284%22%20height=%2214%22%20rx=%227%22%20fill=%22#a07c20%22%20opacity=%220.18%22/%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22222%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227.5%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20font-weight=%22bold%22%20letter-spacing=%221%22%3ECLASSIC%3C/text%3E%0A%0A%20%20%3C!--%20VEGAN%20DAIRY-FREE%20--%3E%0A%20%20%3Ctext%20x=%22100%22%20y=%22242%22%20text-anchor=%22middle%22%20font-family=%22Arial,sans-serif%22%20font-size=%227%22%0A%20%20%20%20%20%20%20%20fill=%22#49332D%22%20opacity=%220.6%22%20letter-spacing=%221%22%3EVEGAN%20%C2%B7%20DAIRY-FREE%3C/text%3E%0A%0A%20%20%3C!--%20shine%20--%3E%0A%20%20%3Crect%20x=%2222%22%20y=%2232%22%20width=%2210%22%20height=%22234%22%20rx=%225%22%20ry=%225%22%20fill=%22#ffffff%22%20opacity=%220.12%22/%3E%0A%3C/svg%3E',
      price: finalPackPrice,
      size: `Pack of ${packSize} · ${volume}`,
      packSize,
      volume,
      originalPrice,
      originalSubtotal: originalPrice,
      discountRate,
      discountPercent,
      discountAmount,
      finalPackPrice,
      finalPrice: finalPackPrice,
      quantity: 1,
      category: 'Custom',
      isCustomPack: true,
      flavours: summarizePackFlavours(items),
      packItems: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: getProductPrice(i, volume),
        volume,
        image: i.image,
      })),
    });
    saveCart();
  }

  function updateCartQuantity(key, quantity) {
    const safeQty = Math.floor(Number(quantity) || 0);
    if (safeQty < 1) return;
    const item = cart.find((i) => i.key === key);
    if (item) {
      item.quantity = safeQty;
      saveCart();
    }
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
  }

  // Per-view transient UI state
  const shopState = { category: 'All', search: '', sort: '' };
  const pdState = { id: null, qty: 1, size: '500 ml' };
  const packState = { packSize: 3, volume: '500 ml', selected: [], lastAddedIndex: -1 };
  const checkoutState = {
    form: { fullName: '', email: '', phone: '', address: '', city: '', pin: '' },
    errors: {},
    order: null,
  };
  const contactState = {
    form: { name: '', email: '', subject: '', message: '' },
    errors: {},
    submitted: false,
  };

  /* ============================================================
     4. UTILITIES: ESCAPING, TOASTS, NAVBAR, REVEAL & PARALLAX
     ============================================================ */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.setAttribute('role', 'status');
    el.textContent = (type === 'success' ? '✓ ' : '') + message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function updateCartBadge() {
    const { cartCount } = calculateCartTotals(cart);
    const badge = document.getElementById('nav-cart-badge');
    const cartBtn = document.getElementById('nav-cart-btn');
    const mobileCartLink = document.getElementById('mobile-cart-link');

    if (badge) {
      badge.textContent = String(cartCount);
      badge.className = `cart-badge${cartCount === 0 ? ' cart-badge--empty' : ''}`;
      if (cartCount > lastBadgeCount) {
        badge.classList.remove('cart-badge-animate');
        void badge.offsetWidth; // trigger reflow for spring replay
        badge.classList.add('cart-badge-animate');
      }
    }
    if (cartBtn) cartBtn.setAttribute('aria-label', `Shopping Cart (${cartCount} items)`);
    if (mobileCartLink) mobileCartLink.textContent = `Cart (${cartCount})`;
    lastBadgeCount = cartCount;
  }

  function updateActiveNav(path) {
    document.querySelectorAll('.navbar__links a, #mobile-menu a').forEach((link) => {
      const target = link.getAttribute('data-route');
      const isMatch = target === '/' ? path === '/' : path === target;
      link.classList.toggle('active', Boolean(isMatch));
    });
  }

  function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('hamburger-btn');
    if (menu) menu.hidden = true;
    if (btn) {
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }

  let revealObserver = null;
  function setupRevealAnimations() {
    if (revealObserver) revealObserver.disconnect();
    const targets = document.querySelectorAll('#app .reveal, #app .reveal-left, #app .reveal-right');
    if (!targets.length) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      targets.forEach((el) => el.classList.add('visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function setupHeroParallax() {
    const heroProducts = document.querySelector('.hero__products');
    const heroBlob = document.querySelector('.hero__blob');
    if (!heroProducts || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScrollParallax = () => {
      const y = Math.min(window.scrollY, 450);
      heroProducts.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
      if (heroBlob) heroBlob.style.transform = `translate3d(0, ${y * 0.04}px, 0)`;
    };
    window._udderlessParallax = onScrollParallax;
    window.addEventListener('scroll', onScrollParallax, { passive: true });
  }

  function cleanupHeroParallax() {
    if (window._udderlessParallax) {
      window.removeEventListener('scroll', window._udderlessParallax);
      window._udderlessParallax = null;
    }
  }

  /* ============================================================
     5. SHARED COMPONENT RENDERERS
     ============================================================ */
  function renderProductCard(p) {
    return `
      <article class="product-card">
        <a href="#/product/${p.id}" class="product-card__img" aria-label="View ${escapeHtml(p.name)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} carton packaging" loading="lazy" />
        </a>
        <div class="product-card__body">
          <div class="product-card__top">
            <span class="badge badge-${escapeHtml(p.category)}">${escapeHtml(p.category)}</span>
            <p class="product-card__price">₹${p.price}</p>
          </div>
          <a href="#/product/${p.id}" class="product-card__name">${escapeHtml(p.name)}</a>
          <div class="product-card__actions">
            <a href="#/product/${p.id}" class="btn btn-outline btn-sm">View Product</a>
            <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderTeamSection(surface = 'home') {
    const sectionClass = surface === 'about' ? 'team-section--about' : 'team-section--home';
    return `
      <section class="section ${sectionClass}">
        <div class="container">
          <p class="section-subtitle reveal">The People Behind the Cartons</p>
          <h2 class="section-title reveal" style="--stagger: 1">Meet the Team</h2>
          <p class="section-desc reveal" style="--stagger: 2">
            Three passionate minds who brought Udderless from a bold college idea to a full-flavoured reality.
          </p>
          <div class="team-grid">
            ${TEAM_MEMBERS.map(
              (m, i) => `
              <div class="team-card reveal" style="--stagger: ${i + 1}">
                <div class="team-card__avatar" aria-hidden="true">
                  <span class="team-avatar__initials">${escapeHtml(m.initials)}</span>
                  <span class="team-avatar__icon">${m.icon}</span>
                </div>
                <h3 class="team-card__name">${escapeHtml(m.name)}</h3>
                <span class="team-card__title">${escapeHtml(m.title)}</span>
                <p class="team-card__bio">${escapeHtml(m.bio)}</p>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderCartTotalsBreakdown(opts) {
    const {
      subtotal,
      autoDiscountAmount = 0,
      autoDiscountLabel = '',
      autoDiscountPercent = 0,
      eligibleSubtotal = 0,
      customPackSubtotal = 0,
      customPackSavings = 0,
      total,
      remainingFor8 = 0,
      remainingFor15 = 0,
      showNudge = true,
      variant = 'summary',
    } = opts;

    const isReceipt = variant === 'receipt';
    const rowCls = isReceipt ? 'order-row' : 'summary-row';
    const discountCls = isReceipt ? 'order-row order-row--discount' : 'summary-row summary-row--discount';
    const totalCls = isReceipt ? 'order-row order-row--total' : 'summary-row summary-row--total';
    const topSpace = isReceipt ? '' : ' style="margin-top: 6px"';

    return `
      <div class="${rowCls}">
        <span>Subtotal (before discount)</span>
        <span>₹${subtotal}</span>
      </div>
      ${
        autoDiscountAmount > 0
          ? `
        <div class="${discountCls}"${topSpace}>
          <div>
            <span>${escapeHtml(autoDiscountLabel)}</span>
            ${
              customPackSubtotal > 0
                ? `<small class="summary-row__sub">${autoDiscountPercent}% off ₹${eligibleSubtotal} individual bottles (custom packs already discounted)</small>`
                : ''
            }
          </div>
          <span>-₹${autoDiscountAmount}</span>
        </div>`
          : ''
      }
      ${
        customPackSavings > 0
          ? `
        <div class="${discountCls}"${topSpace}>
          <span>Custom Pack Savings Included</span>
          <span>₹${customPackSavings} saved</span>
        </div>`
          : ''
      }
      ${
        showNudge && remainingFor8 > 0
          ? `<div class="bundle-nudge" role="status">🛍️ Add <strong>${remainingFor8}</strong> more bottle${remainingFor8 > 1 ? 's' : ''} for <strong>8% off</strong>!</div>`
          : ''
      }
      ${
        showNudge && remainingFor15 > 0
          ? `<div class="bundle-nudge bundle-nudge--upgrade" role="status">✨ 8% bundle applied! Add <strong>${remainingFor15}</strong> more bottle${remainingFor15 > 1 ? 's' : ''} for <strong>15% off</strong>!</div>`
          : ''
      }
      ${!isReceipt ? '<div class="summary-divider"></div>' : ''}
      <div class="${totalCls}">
        <span>Final Payable Total</span>
        <span>₹${total}</span>
      </div>
    `;
  }

  /* ============================================================
     6. PAGE RENDERERS (8 PAGES)
     ============================================================ */

  // ── Page 1: Home ──────────────────────────────────────────
  function renderHomePage(app) {
    const heroShowcase = [getById(3), getById(10), getById(7)].filter(Boolean);
    const bestsellers = getBestsellers();

    app.innerHTML = `
      <main>
        <section class="hero">
          <div class="container hero__inner">
            <div class="hero__content">
              <span class="hero__eyebrow">🌱 100% Dairy-Free · Starting at ₹55</span>
              <h1 class="hero__headline">Milk Without<br />the Moo!</h1>
              <p class="hero__sub">
                Discover delicious plant-based milk alternatives made for everyday moments.
                Explore new flavours without compromising on taste or affordability.
              </p>
              <div class="hero__ctas">
                <a href="#/shop" class="btn btn-primary btn-lg">Shop Now</a>
                <a href="#/build-your-pack" class="btn btn-outline btn-lg">Build Your Pack</a>
              </div>
            </div>

            <div class="hero__visual">
              <div class="hero__blob" aria-hidden="true"></div>
              <svg class="hero__doodle hero__doodle--leaf" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M14 48C14 26 30 14 52 14C52 36 38 50 14 48Z" fill="#536B43" opacity="0.22" />
                <path d="M14 48C26 36 36 26 50 16" stroke="#536B43" stroke-width="2.5" stroke-linecap="round" />
              </svg>
              <svg class="hero__doodle hero__doodle--drop" viewBox="0 0 48 56" fill="none" aria-hidden="true">
                <path d="M24 6C15 18 10 26 10 34C10 42.2 16.3 48 24 48C31.7 48 38 42.2 38 34C38 26 33 18 24 6Z" fill="#E94C91" opacity="0.18" />
                <circle cx="24" cy="34" r="4" fill="#E94C91" opacity="0.4" />
              </svg>

              <div class="hero__products">
                ${heroShowcase
                  .map(
                    (product, i) => `
                  <a href="#/product/${product.id}" class="hero__carton hero__carton--${i}" aria-label="View ${escapeHtml(product.name)}">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} packaging" />
                  </a>`
                  )
                  .join('')}
              </div>

              <div class="hero__pill hero__pill--1">🌾 Classic Series</div>
              <div class="hero__pill hero__pill--2">🍓 Fruit Series</div>
              <div class="hero__pill hero__pill--3">✨ Special Series</div>
            </div>
          </div>
        </section>

        <section class="section categories-section">
          <div class="container">
            <p class="section-subtitle reveal">Browse by Series</p>
            <h2 class="section-title reveal" style="--stagger: 1">Shop by Category</h2>
            <p class="section-desc reveal" style="--stagger: 2">
              Pick a series that fits your mood — from daily chai essentials to smoothies and cafe-style treats.
            </p>
            <div class="categories-grid">
              ${CATEGORY_CARDS.map(
                (c, i) => `
                <a href="#/shop?category=${encodeURIComponent(c.label)}" class="category-card reveal" style="--cat-bg: ${c.bg}; --cat-accent: ${c.accent}; --stagger: ${i + 1}">
                  <span class="category-card__icon" aria-hidden="true">${c.emoji}</span>
                  <h3>${escapeHtml(c.label)}</h3>
                  <p>${escapeHtml(c.desc)}</p>
                  <span class="category-card__cta">Shop ${escapeHtml(c.label)} →</span>
                </a>`
              ).join('')}
            </div>
          </div>
        </section>

        <section class="section bestsellers-section">
          <div class="container">
            <p class="section-subtitle reveal">Crowd Favourites</p>
            <h2 class="section-title reveal" style="--stagger: 1">Bestsellers</h2>
            <p class="section-desc reveal" style="--stagger: 2">
              Four fan-favourite cartons loved for morning coffee, shakes, and everyday pouring.
            </p>
            <div class="grid-4">
              ${bestsellers
                .map(
                  (p, i) => `
                <div class="reveal" style="--stagger: ${i + 1}">
                  ${renderProductCard(p)}
                </div>`
                )
                .join('')}
            </div>
            <div class="reveal" style="text-align: center; margin-top: 36px; --stagger: 5">
              <a href="#/shop" class="btn btn-outline">View All 11 Flavours</a>
            </div>
          </div>
        </section>

        <section class="section why-section">
          <div class="container">
            <p class="section-subtitle reveal">The Udderless Promise</p>
            <h2 class="section-title reveal" style="--stagger: 1">Why Udderless?</h2>
            <p class="section-desc reveal" style="--stagger: 2">
              Thoughtfully crafted to make plant-based choices joyful, practical, and easy on the wallet.
            </p>
            <div class="why-grid">
              ${WHY_CARDS.map(
                (w, i) => `
                <div class="why-card reveal" style="--stagger: ${i + 1}">
                  <span class="why-card__icon" aria-hidden="true">${w.icon}</span>
                  <h3>${escapeHtml(w.title)}</h3>
                  <p>${escapeHtml(w.desc)}</p>
                </div>`
              ).join('')}
            </div>
          </div>
        </section>

        <section class="section story-section">
          <div class="container story-inner">
            <div class="story-visual reveal-left">
              <div class="story-blob">
                <svg viewBox="0 0 120 120" width="96" height="96" fill="none" aria-hidden="true">
                  <path d="M60 18C40 36 32 54 32 70C32 87 44.5 98 60 98C75.5 98 88 87 88 70C88 54 80 36 60 18Z" fill="#FFFFFF" stroke="#E94C91" stroke-width="4" />
                  <path d="M70 30C80 18 94 18 100 22C96 34 84 42 71 41" fill="#536B43" />
                  <path d="M51 60C48 67 48 74 51 80" stroke="#F7C8D0" stroke-width="5" stroke-linecap="round" />
                </svg>
              </div>
            </div>
            <div class="story-content reveal-right">
              <p class="section-subtitle">Brand Story</p>
              <h2 class="section-title">Better Than the Udders. Made for Everyday Routines.</h2>
              <p class="story-copy">
                Udderless started with a straightforward goal: make delicious, dairy-free plant-based milk
                accessible and budget-friendly for students, families, and everyday kitchens.
              </p>
              <p class="story-copy">
                Whether it's a quick breakfast cereal, an afternoon mango smoothie, or an iced chocolate treat,
                every carton is crafted to bring variety and smile-worthy flavour into your daily routine.
              </p>
              <a href="#/about" class="btn btn-green">About Us →</a>
            </div>
          </div>
        </section>

        ${renderTeamSection('home')}

        <section class="promo-banner">
          <div class="container promo-banner__inner">
            <div>
              <h2>Your Favourite Flavour Is Waiting!</h2>
              <p>Explore all 11 plant-based milk flavours starting at ₹55, or build your own custom pack.</p>
            </div>
            <a href="#/shop" class="btn btn-primary btn-lg">Explore All Products</a>
          </div>
        </section>
      </main>
    `;

    setupHeroParallax();
  }

  // ── Page 2: Shop All ──────────────────────────────────────
  function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (shopState.category !== 'All') {
      list = list.filter((p) => p.category === shopState.category);
    }
    if (shopState.search.trim()) {
      const q = shopState.search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (shopState.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (shopState.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }

  function updateShopResults() {
    const resultsWrap = document.getElementById('shop-results-area');
    if (!resultsWrap) return;
    const filtered = getFilteredProducts();
    const catNote = shopState.category !== 'All' ? ` in ${escapeHtml(shopState.category)}` : '';

    resultsWrap.innerHTML = `
      <p class="results-count">
        Showing <strong>${filtered.length}</strong> product${filtered.length !== 1 ? 's' : ''}${catNote}
      </p>
      ${
        filtered.length === 0
          ? `
        <div class="empty-state">
          <div class="empty-state__icon">🔍</div>
          <h3 class="empty-state__title">No products found</h3>
          <p class="empty-state__desc">Try a different search term or reset the category filter.</p>
          <button type="button" id="clear-shop-filters" class="btn btn-primary">Clear Filters</button>
        </div>`
          : `<div class="shop-grid">${filtered.map(renderProductCard).join('')}</div>`
      }
    `;

    const clearBtn = document.getElementById('clear-shop-filters');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        shopState.search = '';
        shopState.category = 'All';
        const searchInput = document.getElementById('shop-search');
        if (searchInput) searchInput.value = '';
        if (window.location.hash !== '#/shop') {
          window.location.hash = '#/shop';
        } else {
          renderCurrentRoute();
        }
      });
    }
  }

  function renderShopPage(app, query) {
    const validCats = ['All', 'Classic', 'Fruit', 'Special'];
    const qCat = query.get('category');
    shopState.category = validCats.includes(qCat) ? qCat : 'All';

    app.innerHTML = `
      <main>
        <section class="shop-header">
          <div class="container">
            <p class="section-subtitle">Complete Collection</p>
            <h1 class="section-title">Shop All Flavours</h1>
            <p class="section-desc" style="margin-bottom: 0">
              Explore all 11 plant-based milk flavours across Classic, Fruit, and Special series.
            </p>
          </div>
        </section>

        <section class="shop-controls">
          <div class="container shop-controls__inner">
            <div class="filter-tabs" role="tablist" aria-label="Product categories">
              ${validCats
                .map(
                  (cat) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${shopState.category === cat}"
                  class="filter-tab${shopState.category === cat ? ' active' : ''}"
                  data-filter-cat="${cat}"
                >${cat}</button>`
                )
                .join('')}
            </div>

            <div class="shop-controls__right">
              <div class="search-bar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#755b54" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  id="shop-search"
                  type="text"
                  aria-label="Search products by name"
                  placeholder="Search by flavour name..."
                  value="${escapeHtml(shopState.search)}"
                />
              </div>

              <select id="shop-sort" class="sort-select" aria-label="Sort products">
                <option value="" ${shopState.sort === '' ? 'selected' : ''}>Sort: Featured</option>
                <option value="price-asc" ${shopState.sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-desc" ${shopState.sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              </select>
            </div>
          </div>
        </section>

        <section class="section-sm">
          <div id="shop-results-area" class="container"></div>
        </section>
      </main>
    `;

    updateShopResults();

    document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter-cat');
        window.location.hash = cat === 'All' ? '#/shop' : `#/shop?category=${encodeURIComponent(cat)}`;
      });
    });

    const searchInput = document.getElementById('shop-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        shopState.search = e.target.value;
        updateShopResults();
      });
    }

    const sortSelect = document.getElementById('shop-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        shopState.sort = e.target.value;
        updateShopResults();
      });
    }
  }

  // ── Page 3: Product Details ───────────────────────────────
  function renderProductDetailsPage(app, idParam) {
    const product = getById(idParam);
    if (!product) {
      app.innerHTML = `
        <main>
          <div class="container empty-state" style="padding-top: 120px">
            <div class="empty-state__icon">🥛</div>
            <h2 class="empty-state__title">Product Not Found</h2>
            <p class="empty-state__desc">That flavour could not be found in our catalog.</p>
            <a href="#/shop" class="btn btn-primary">Back to Shop All</a>
          </div>
        </main>
      `;
      return;
    }

    if (pdState.id !== product.id) {
      pdState.id = product.id;
      pdState.qty = 1;
      pdState.size = '500 ml';
    }

    const related = getRelated(product);
    const selectedPrice = getProductPrice(product, pdState.size);

    app.innerHTML = `
      <main>
        <div class="breadcrumb-bar">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span>›</span>
              <a href="#/shop">Shop</a>
              <span>›</span>
              <a href="#/shop?category=${encodeURIComponent(product.category)}">${escapeHtml(product.category)}</a>
              <span>›</span>
              <span>${escapeHtml(product.name)}</span>
            </nav>
          </div>
        </div>

        <section class="pd-section">
          <div class="container pd-inner">
            <div class="pd-image-wrap reveal-left visible">
              <div class="pd-image">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} packaging" />
              </div>
            </div>

            <div class="pd-info reveal-right visible">
              <span class="badge badge-${escapeHtml(product.category)}">${escapeHtml(product.category)} Series</span>
              <h1 class="pd-name">${escapeHtml(product.name)}</h1>

              <div class="pd-price-row">
                <span id="pd-price" class="pd-price">₹${selectedPrice}</span>
                <span id="pd-size-pill" class="pd-size-label">${escapeHtml(pdState.size)}</span>
              </div>

              <p class="pd-series-desc">${escapeHtml(SERIES_DESCRIPTIONS[product.category])}</p>
              <p class="pd-desc">${escapeHtml(product.description)}</p>

              <div class="pd-divider"></div>

              <div class="pd-option-group">
                <label class="pd-option-label">Select Pack Size</label>
                <div class="size-buttons">
                  ${VOLUME_OPTIONS.map(
                    (s) => `
                    <button
                      type="button"
                      class="size-btn${pdState.size === s ? ' active' : ''}"
                      data-pd-size="${s}"
                    >
                      ${s}
                      <small class="size-btn__price">₹${getProductPrice(product, s)}</small>
                    </button>`
                  ).join('')}
                </div>
              </div>

              <div class="pd-option-group">
                <label class="pd-option-label">Quantity</label>
                <div class="qty-selector">
                  <button type="button" id="pd-qty-dec" aria-label="Decrease quantity" ${pdState.qty <= 1 ? 'disabled' : ''}>−</button>
                  <span id="pd-qty-val">${pdState.qty}</span>
                  <button type="button" id="pd-qty-inc" aria-label="Increase quantity">+</button>
                </div>
              </div>

              <div class="pd-actions">
                <button type="button" id="pd-add-btn" class="btn btn-primary btn-lg">
                  Add to Cart · ₹${selectedPrice * pdState.qty}
                </button>
                <a href="#/cart" class="btn btn-outline btn-lg">View Cart</a>
              </div>

              <div class="pd-meta">
                <span>✓ 100% Dairy-Free</span>
                <span>✓ Lactose-Free</span>
                <span>✓ Plant-Based</span>
              </div>
            </div>
          </div>
        </section>

        ${
          related.length > 0
            ? `
          <section class="section related-section">
            <div class="container">
              <p class="section-subtitle">More from ${escapeHtml(product.category)} Series</p>
              <h2 class="section-title">Related Products</h2>
              <div class="grid-4">
                ${related
                  .map(
                    (p, i) => `
                  <div class="reveal" style="--stagger: ${i + 1}">
                    ${renderProductCard(p)}
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </section>`
            : ''
        }
      </main>
    `;

    const syncPdPricing = () => {
      const price = getProductPrice(product, pdState.size);
      document.getElementById('pd-price').textContent = `₹${price}`;
      document.getElementById('pd-size-pill').textContent = pdState.size;
      document.getElementById('pd-qty-val').textContent = String(pdState.qty);
      document.getElementById('pd-qty-dec').disabled = pdState.qty <= 1;
      document.getElementById('pd-add-btn').textContent = `Add to Cart · ₹${price * pdState.qty}`;
      document.querySelectorAll('[data-pd-size]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-pd-size') === pdState.size);
      });
    };

    document.querySelectorAll('[data-pd-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pdState.size = btn.getAttribute('data-pd-size');
        syncPdPricing();
      });
    });

    document.getElementById('pd-qty-dec').addEventListener('click', () => {
      if (pdState.qty > 1) {
        pdState.qty -= 1;
        syncPdPricing();
      }
    });

    document.getElementById('pd-qty-inc').addEventListener('click', () => {
      pdState.qty += 1;
      syncPdPricing();
    });

    document.getElementById('pd-add-btn').addEventListener('click', () => {
      addItemToCart(product, pdState.qty, pdState.size);
      showToast(`${product.name} (${pdState.size} × ${pdState.qty}) added to cart!`, 'success');
    });
  }

  // ── Page 4: Build Your Own Pack ───────────────────────────
  function renderBuildYourPackPage(app) {
    const { packSize, volume, selected, lastAddedIndex } = packState;
    const slotsRemaining = packSize - selected.length;
    const { originalPrice, discountPercent, discountAmount, finalPackPrice } =
      calculatePackPricing(selected, packSize, volume);

    const getCount = (id) => selected.filter((s) => s.id === id).length;

    app.innerHTML = `
      <main>
        <section class="pack-header">
          <div class="container">
            <p class="section-subtitle">Mix, Match &amp; Save</p>
            <h1 class="section-title">Build Your Own Pack</h1>
            <p class="section-desc" style="margin-bottom: 0">
              Save 8% on any Pack of 3 or 15% on any Pack of 6 — available in both 500 ml and 1 L bottles across all 11 flavours.
            </p>
          </div>
        </section>

        <section class="section-sm">
          <div class="container">
            <!-- Step 1 -->
            <div class="pack-step">
              <h2 class="pack-step__title">Step 1: Choose Pack Size &amp; Bottle Volume</h2>
              <div class="pack-size-options">
                ${[3, 6]
                  .map((size) => {
                    const pct = PACK_DISCOUNTS[size];
                    return `
                    <button type="button" class="pack-size-btn${packSize === size ? ' active' : ''}" data-pack-size="${size}">
                      <span class="pack-size-discount-pill">${pct}% OFF</span>
                      <span class="pack-size-btn__icon" aria-hidden="true">${size === 3 ? '📦' : '🎁'}</span>
                      <span class="pack-size-btn__label">Pack of ${size}</span>
                      <span class="pack-size-btn__desc">Pick any ${size} flavours &amp; save ${pct}% automatically</span>
                    </button>`;
                  })
                  .join('')}
              </div>

              <div class="pack-volume-bar">
                <div>
                  <p class="pack-volume-bar__label">Bottle Volume</p>
                  <p class="pack-volume-bar__sub">Switch cleanly between 500 ml and 1 L cartons — pack discount applies to both</p>
                </div>
                <div class="pack-volume-options" role="group" aria-label="Select bottle volume">
                  ${VOLUME_OPTIONS.map(
                    (vol) => `
                    <button
                      type="button"
                      class="pack-volume-btn${volume === vol ? ' active' : ''}"
                      data-pack-volume="${vol}"
                      aria-pressed="${volume === vol}"
                    >
                      <span>${vol}</span>
                      <small>${vol === '500 ml' ? 'From ₹55' : 'From ₹100'}</small>
                    </button>`
                  ).join('')}
                </div>
              </div>
            </div>

            <!-- Visual Pack Slots & Breakdown -->
            <div class="pack-slots-wrap">
              <div class="pack-slots-header">
                <div class="pack-slots-title-group">
                  <h3>Your Pack of ${packSize} · ${escapeHtml(volume)}</h3>
                  <span class="pack-discount-tag">🌱 ${discountPercent}% Pack Discount Active</span>
                </div>
                <span class="slots-counter${slotsRemaining === 0 ? ' full' : ''}" aria-live="polite">
                  ${selected.length} of ${packSize} selected${
                    slotsRemaining > 0
                      ? ` — ${slotsRemaining} slot${slotsRemaining > 1 ? 's' : ''} remaining`
                      : ' — Pack complete!'
                  }
                </span>
              </div>

              <div class="pack-slots">
                ${Array.from({ length: packSize })
                  .map((_, i) => {
                    const item = selected[i];
                    if (!item) {
                      return `
                        <div class="pack-slot">
                          <div class="pack-slot__empty">
                            <span>+</span>
                            <p>Slot ${i + 1}</p>
                          </div>
                        </div>`;
                    }
                    const unitPrice = getProductPrice(item, volume);
                    const popClass = i === lastAddedIndex ? ' pack-slot--pop' : '';
                    return `
                      <div class="pack-slot filled${popClass}">
                        <div class="pack-slot__img">
                          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} packaging" />
                        </div>
                        <p class="pack-slot__name">${escapeHtml(item.name)}</p>
                        <p class="pack-slot__price">₹${unitPrice} <span>· ${escapeHtml(volume)}</span></p>
                        <button
                          type="button"
                          class="pack-slot__remove"
                          data-slot-remove="${escapeHtml(item._uid)}"
                          aria-label="Remove ${escapeHtml(item.name)} from slot ${i + 1}"
                        >✕</button>
                      </div>`;
                  })
                  .join('')}
              </div>

              <div class="pack-total-row">
                <div class="pack-pricing-breakdown">
                  <div class="pack-breakdown-line">
                    <span>Original Price (${selected.length}/${packSize} · ${escapeHtml(volume)})</span>
                    <strong>₹${originalPrice}</strong>
                  </div>
                  <div class="pack-breakdown-line pack-breakdown-line--discount">
                    <span>Discount (Pack of ${packSize})</span>
                    <strong>-₹${discountAmount} (${discountPercent}% off)</strong>
                  </div>
                  <div class="pack-breakdown-final">
                    <span class="pack-total-label">Final Pack Price</span>
                    <div class="pack-total-price-group">
                      ${
                        originalPrice > 0 && discountAmount > 0
                          ? `<s class="pack-total-strike">₹${originalPrice}</s>`
                          : ''
                      }
                      <span class="pack-total-price">₹${finalPackPrice}</span>
                      ${
                        discountAmount > 0
                          ? `<span class="pack-savings-pill">You save ₹${discountAmount}!</span>`
                          : ''
                      }
                    </div>
                  </div>
                </div>

                <div class="pack-total-actions">
                  ${
                    selected.length > 0
                      ? '<button type="button" id="pack-clear-btn" class="btn btn-ghost">Clear Slots</button>'
                      : ''
                  }
                  <button
                    type="button"
                    id="pack-add-cart-btn"
                    class="btn btn-primary btn-lg"
                    ${selected.length !== packSize ? 'disabled' : ''}
                  >Add Pack to Cart · ₹${finalPackPrice}</button>
                  <a href="#/cart" class="btn btn-outline">Go to Cart</a>
                </div>
              </div>
            </div>

            <!-- Step 2: Flavour Picker -->
            <div class="pack-step">
              <div class="pack-step__header">
                <h2 class="pack-step__title" style="margin-bottom: 0">
                  Step 2: Pick Your Flavours (${selected.length}/${packSize})
                </h2>
                <span class="pack-step__volume-badge">Showing ${escapeHtml(volume)} prices</span>
              </div>

              ${['Classic', 'Fruit', 'Special']
                .map(
                  (cat) => `
                <div class="pack-category-group">
                  <h3 class="pack-category-title">
                    ${cat === 'Classic' ? '🌾' : cat === 'Fruit' ? '🍓' : '✨'} ${cat} Series
                  </h3>
                  <div class="pack-products-grid">
                    ${PRODUCTS.filter((p) => p.category === cat)
                      .map((p) => {
                        const count = getCount(p.id);
                        const isFull = selected.length >= packSize;
                        const unitPrice = getProductPrice(p, volume);
                        return `
                        <div class="pack-product-card${count > 0 ? ' selected' : ''}">
                          <div class="pack-product-card__img">
                            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} packaging" />
                          </div>
                          <div class="pack-product-card__info">
                            <p class="pack-product-card__name">${escapeHtml(p.name)}</p>
                            <p class="pack-product-card__price">₹${unitPrice}</p>
                          </div>
                          <div class="pack-product-card__ctrl">
                            <button
                              type="button"
                              class="pack-step-btn"
                              data-pack-dec="${p.id}"
                              ${count === 0 ? 'disabled' : ''}
                              aria-label="Remove one ${escapeHtml(p.name)}"
                            >−</button>
                            <span class="pack-count-value" aria-label="${count} selected">${count}</span>
                            <button
                              type="button"
                              class="pack-step-btn pack-step-btn--add"
                              data-pack-inc="${p.id}"
                              ${isFull ? 'disabled' : ''}
                              aria-label="Add one ${escapeHtml(p.name)}"
                            >+</button>
                          </div>
                        </div>`;
                      })
                      .join('')}
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>
      </main>
    `;

    // Clear one-shot pop flag after rendering
    packState.lastAddedIndex = -1;

    document.querySelectorAll('[data-pack-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const newSize = Number(btn.getAttribute('data-pack-size'));
        packState.packSize = newSize;
        if (packState.selected.length > newSize) {
          packState.selected = packState.selected.slice(0, newSize);
          showToast(`Trimmed selection to fit Pack of ${newSize}.`, 'default');
        }
        renderBuildYourPackPage(app);
      });
    });

    document.querySelectorAll('[data-pack-volume]').forEach((btn) => {
      btn.addEventListener('click', () => {
        packState.volume = btn.getAttribute('data-pack-volume');
        renderBuildYourPackPage(app);
      });
    });

    document.querySelectorAll('[data-pack-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (packState.selected.length >= packState.packSize) {
          showToast(`Pack of ${packState.packSize} is already full! Remove an item to swap.`, 'error');
          return;
        }
        const prod = getById(btn.getAttribute('data-pack-inc'));
        if (!prod) return;
        packState.lastAddedIndex = packState.selected.length;
        packState.selected.push({
          ...prod,
          _uid: `${prod.id}-${Date.now()}-${Math.random()}`,
        });
        renderBuildYourPackPage(app);
      });
    });

    document.querySelectorAll('[data-pack-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.getAttribute('data-pack-dec'));
        for (let i = packState.selected.length - 1; i >= 0; i -= 1) {
          if (packState.selected[i].id === pid) {
            packState.selected.splice(i, 1);
            break;
          }
        }
        renderBuildYourPackPage(app);
      });
    });

    document.querySelectorAll('[data-slot-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-slot-remove');
        packState.selected = packState.selected.filter((item) => item._uid !== uid);
        renderBuildYourPackPage(app);
      });
    });

    const clearBtn = document.getElementById('pack-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        packState.selected = [];
        renderBuildYourPackPage(app);
      });
    }

    document.getElementById('pack-add-cart-btn').addEventListener('click', () => {
      if (packState.selected.length !== packState.packSize) {
        const rem = packState.packSize - packState.selected.length;
        showToast(`Please select ${rem} more flavour${rem > 1 ? 's' : ''} to complete your pack.`, 'error');
        return;
      }
      const pricing = calculatePackPricing(packState.selected, packState.packSize, packState.volume);
      addCustomPackToCart(packState.selected, packState.packSize, packState.volume);
      showToast(
        `Custom Pack of ${packState.packSize} (${packState.volume}) added at ₹${pricing.finalPackPrice} (saved ₹${pricing.discountAmount})!`,
        'success'
      );
      packState.selected = [];
      renderBuildYourPackPage(app);
    });
  }

  // ── Page 5: Shopping Cart ─────────────────────────────────
  function renderCartPage(app) {
    if (cart.length === 0) {
      app.innerHTML = `
        <main>
          <div class="container">
            <div class="empty-state" style="padding-top: 110px">
              <div class="empty-state__icon">🛒</div>
              <h1 class="empty-state__title">Your cart is empty</h1>
              <p class="empty-state__desc">
                Looks like you haven’t added any Udderless flavours yet. Browse all 11 flavours or build your own custom pack!
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap">
                <a href="#/shop" class="btn btn-primary btn-lg">Explore Shop All</a>
                <a href="#/build-your-pack" class="btn btn-outline btn-lg">Build Your Pack</a>
              </div>
            </div>
          </div>
        </main>
      `;
      return;
    }

    const totals = calculateCartTotals(cart);

    app.innerHTML = `
      <main>
        <section class="cart-header">
          <div class="container">
            <p class="section-subtitle">Your Selections</p>
            <h1 class="section-title">Shopping Cart</h1>
          </div>
        </section>

        <section class="section-sm">
          <div class="container cart-layout">
            <div class="cart-items">
              ${cart
                .map((item) => {
                  const packOrig = item.originalPrice ?? item.originalSubtotal;
                  const hasPackDisc = item.isCustomPack && item.discountAmount > 0 && packOrig != null;
                  const badgeText = item.packSize ? `Pack of ${item.packSize}` : item.size;
                  return `
                  <div class="cart-item">
                    <div class="cart-item__img">
                      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} packaging" />
                    </div>
                    <div class="cart-item__info">
                      <div class="cart-item__header">
                        <div>
                          <h2 class="cart-item__name">${escapeHtml(item.name)}</h2>
                          ${
                            item.isCustomPack
                              ? `
                            <div class="cart-item__pack-details">
                              <div class="cart-item__meta">
                                <span class="badge badge-Custom">${escapeHtml(badgeText)}</span>
                                ${item.volume ? `<span class="cart-item__size">Bottle Size: ${escapeHtml(item.volume)}</span>` : ''}
                                ${hasPackDisc ? `<span class="cart-item__discount-pill">${item.discountPercent}% Pack Discount</span>` : ''}
                              </div>
                              <p class="cart-item__flavours">Includes: ${escapeHtml(item.flavours)}</p>
                              ${
                                hasPackDisc
                                  ? `<p class="cart-item__pack-savings">Original Price: <s>₹${packOrig * item.quantity}</s> · Discount: <strong>-₹${item.discountAmount * item.quantity} (${item.discountPercent}% off)</strong></p>`
                                  : ''
                              }
                            </div>`
                              : `
                            <div class="cart-item__meta">
                              <span class="badge badge-${escapeHtml(item.category)}">${escapeHtml(item.category)}</span>
                              <span class="cart-item__size">Size: ${escapeHtml(item.size)}</span>
                            </div>`
                          }
                        </div>
                        <button type="button" class="cart-item__remove" data-cart-remove="${escapeHtml(item.key)}" aria-label="Remove ${escapeHtml(item.name)}">
                          Remove
                        </button>
                      </div>

                      <div class="cart-item__footer">
                        <p class="cart-item__unit-price">
                          ${
                            hasPackDisc
                              ? `<s class="cart-price-strike">₹${packOrig}</s> ₹${item.price} per pack`
                              : `₹${item.price} each`
                          }
                        </p>

                        <div class="qty-selector qty-selector--sm">
                          <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="Decrease ${escapeHtml(item.name)} quantity" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                          <span>${item.quantity}</span>
                          <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="Increase ${escapeHtml(item.name)} quantity">+</button>
                        </div>

                        <div class="cart-item__subtotal-wrap">
                          ${hasPackDisc ? `<span class="cart-item__orig-line">₹${packOrig * item.quantity}</span>` : ''}
                          <p class="cart-item__subtotal">₹${item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>

            <aside class="cart-summary">
              <div class="cart-summary__card">
                <h2>Cart Summary</h2>
                <div class="cart-summary__rows">
                  ${cart
                    .map((item) => {
                      const label =
                        item.isCustomPack && item.volume
                          ? `${item.name} (${item.volume})`
                          : `${item.name} (${item.size})`;
                      const hasDisc = item.isCustomPack && item.discountAmount > 0;
                      return `
                      <div class="summary-row">
                        <span>
                          ${escapeHtml(label)} × ${item.quantity}
                          ${
                            hasDisc
                              ? `<small class="summary-row__sub">${item.discountPercent}% off · Saved ₹${item.discountAmount * item.quantity}</small>`
                              : ''
                          }
                        </span>
                        <span>₹${item.price * item.quantity}</span>
                      </div>`;
                    })
                    .join('')}
                </div>

                <div class="summary-divider"></div>
                ${renderCartTotalsBreakdown({
                  subtotal: totals.subtotalBeforeAutoDiscount,
                  autoDiscountAmount: totals.autoDiscountAmount,
                  autoDiscountLabel: totals.autoDiscountLabel,
                  autoDiscountPercent: totals.autoDiscountPercent,
                  eligibleSubtotal: totals.eligibleSubtotal,
                  customPackSubtotal: totals.customPackSubtotal,
                  customPackSavings: totals.customPackSavings,
                  total: totals.finalPayableTotal,
                  remainingFor8: totals.remainingFor8,
                  remainingFor15: totals.remainingFor15,
                })}

                <p class="summary-note">
                  ${
                    totals.totalSavings > 0
                      ? `You're saving ₹${totals.totalSavings} with Udderless bundle discounts!`
                      : 'Demo store pricing · Free demo checkout'
                  }
                </p>
                <a href="#/checkout" class="btn btn-primary" style="width: 100%">Proceed to Checkout →</a>
                <a href="#/shop" class="btn btn-ghost" style="width: 100%; margin-top: 10px">Continue Shopping</a>
              </div>
            </aside>
          </div>
        </section>
      </main>
    `;

    document.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-cart-dec');
        const found = cart.find((i) => i.key === key);
        if (found && found.quantity > 1) {
          updateCartQuantity(key, found.quantity - 1);
          renderCartPage(app);
        }
      });
    });

    document.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-cart-inc');
        const found = cart.find((i) => i.key === key);
        if (found) {
          updateCartQuantity(key, found.quantity + 1);
          renderCartPage(app);
        }
      });
    });

    document.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-cart-remove');
        const found = cart.find((i) => i.key === key);
        removeCartItem(key);
        showToast(`${found ? found.name : 'Item'} removed from cart.`, 'default');
        renderCartPage(app);
      });
    });
  }

  // ── Page 6: Demo Checkout ─────────────────────────────────
  function renderCheckoutPage(app) {
    if (cart.length === 0 && !checkoutState.order) {
      app.innerHTML = `
        <main>
          <div class="container">
            <div class="empty-state" style="padding-top: 110px">
              <div class="empty-state__icon">🛒</div>
              <h1 class="empty-state__title">Nothing to checkout</h1>
              <p class="empty-state__desc">Your cart is empty. Add products before opening Demo Checkout.</p>
              <a href="#/shop" class="btn btn-primary btn-lg">Shop All Flavours</a>
            </div>
          </div>
        </main>
      `;
      return;
    }

    if (checkoutState.order) {
      const ord = checkoutState.order;
      app.innerHTML = `
        <main>
          <div class="container order-confirmation">
            <div class="order-confirmation__card">
              <div class="order-confirmation__icon">🎉</div>
              <span class="demo-badge">DEMO ORDER CONFIRMATION</span>
              <h1>Thank You, ${escapeHtml(ord.customer.fullName)}!</h1>
              <p class="order-id">Demo Order ID: <strong>${escapeHtml(ord.id)}</strong></p>
              <p class="order-note">
                This is a <strong>demonstration checkout</strong> for the Udderless project. No payment was processed and no physical order is dispatched or delivered.
              </p>

              <div class="order-summary">
                <h3>Customer Details</h3>
                <p class="order-customer-line">
                  ${escapeHtml(ord.customer.address)}, ${escapeHtml(ord.customer.city)} — ${escapeHtml(ord.customer.pin)}
                </p>
                <p class="order-customer-line">
                  ${escapeHtml(ord.customer.email)} · ${escapeHtml(ord.customer.phone)}
                </p>

                <h3 style="margin-top: 20px">Order Summary</h3>
                ${ord.items
                  .map((item) => {
                    const packOrig = item.originalPrice ?? item.originalSubtotal;
                    return `
                    <div class="order-row">
                      <div>
                        <span>${escapeHtml(item.name)} (${escapeHtml(item.size)}) × ${item.quantity}</span>
                        ${item.isCustomPack && item.flavours ? `<p class="order-pack-sub">${escapeHtml(item.flavours)}</p>` : ''}
                        ${
                          item.isCustomPack && item.discountAmount > 0 && packOrig != null
                            ? `<p class="order-pack-discount">Original ₹${packOrig * item.quantity} · -₹${item.discountAmount * item.quantity} (${item.discountPercent}% off)</p>`
                            : ''
                        }
                      </div>
                      <span>₹${item.price * item.quantity}</span>
                    </div>`;
                  })
                  .join('')}

                ${renderCartTotalsBreakdown({
                  variant: 'receipt',
                  showNudge: false,
                  subtotal: ord.subtotal ?? ord.total,
                  autoDiscountAmount: ord.autoDiscountAmount || 0,
                  autoDiscountLabel: ord.autoDiscountLabel || '',
                  autoDiscountPercent: ord.autoDiscountPercent || 0,
                  eligibleSubtotal: ord.eligibleSubtotal || 0,
                  customPackSubtotal: ord.customPackSubtotal || 0,
                  customPackSavings: ord.customPackSavings || 0,
                  total: ord.total,
                })}
              </div>

              <div class="order-actions">
                <a href="#/shop" class="btn btn-primary btn-lg">Back to Shop</a>
                <a href="#/" class="btn btn-outline btn-lg">Return Home</a>
              </div>
            </div>
          </div>
        </main>
      `;
      return;
    }

    const totals = calculateCartTotals(cart);
    const { form, errors } = checkoutState;

    app.innerHTML = `
      <main>
        <section class="checkout-header">
          <div class="container">
            <div class="demo-badge">DEMO CHECKOUT — Simulation Only · No Real Payment</div>
            <p class="section-subtitle">Almost There</p>
            <h1 class="section-title">Demo Checkout</h1>
          </div>
        </section>

        <section class="section-sm">
          <div class="container checkout-layout">
            <form id="checkout-form" class="checkout-form" novalidate>
              <div class="form-section">
                <h2>Delivery Details (Demo)</h2>

                <div class="form-group">
                  <label for="checkout-name">Full Name *</label>
                  <input id="checkout-name" name="fullName" type="text" placeholder="Enter your full name" value="${escapeHtml(form.fullName)}" />
                  ${errors.fullName ? `<p class="form-error">${escapeHtml(errors.fullName)}</p>` : ''}
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-email">Email Address *</label>
                    <input id="checkout-email" name="email" type="email" placeholder="you@example.com" value="${escapeHtml(form.email)}" />
                    ${errors.email ? `<p class="form-error">${escapeHtml(errors.email)}</p>` : ''}
                  </div>
                  <div class="form-group">
                    <label for="checkout-phone">Phone Number *</label>
                    <input id="checkout-phone" name="phone" type="tel" placeholder="+91 98765 43210" value="${escapeHtml(form.phone)}" />
                    ${errors.phone ? `<p class="form-error">${escapeHtml(errors.phone)}</p>` : ''}
                  </div>
                </div>

                <div class="form-group">
                  <label for="checkout-address">Delivery Address *</label>
                  <input id="checkout-address" name="address" type="text" placeholder="House/Hostel no., Street, Area" value="${escapeHtml(form.address)}" />
                  ${errors.address ? `<p class="form-error">${escapeHtml(errors.address)}</p>` : ''}
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-city">City *</label>
                    <input id="checkout-city" name="city" type="text" placeholder="Your city" value="${escapeHtml(form.city)}" />
                    ${errors.city ? `<p class="form-error">${escapeHtml(errors.city)}</p>` : ''}
                  </div>
                  <div class="form-group">
                    <label for="checkout-pin">PIN Code *</label>
                    <input id="checkout-pin" name="pin" type="text" placeholder="6-digit PIN" maxlength="6" value="${escapeHtml(form.pin)}" />
                    ${errors.pin ? `<p class="form-error">${escapeHtml(errors.pin)}</p>` : ''}
                  </div>
                </div>
              </div>

              <div class="payment-notice">
                <span aria-hidden="true">🔒</span>
                <p>
                  <strong>Demo Checkout Notice:</strong> No card numbers, CVVs, UPI PINs, or real payment gateways are connected. Submitting places a simulated local demo order only.
                </p>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" style="width: 100%">
                Place Demo Order · ₹${totals.finalPayableTotal}
              </button>
            </form>

            <aside class="checkout-summary">
              <div class="cart-summary__card">
                <h2>Order Summary</h2>
                <div class="cart-summary__rows">
                  ${cart
                    .map((item) => {
                      const packOrig = item.originalPrice ?? item.originalSubtotal;
                      return `
                      <div class="summary-row">
                        <div>
                          <p style="font-weight: 800; color: var(--dark-brown); font-size: 0.9rem">${escapeHtml(item.name)}</p>
                          <p style="font-size: 0.78rem; color: var(--muted-brown)">${escapeHtml(item.size)} × ${item.quantity}</p>
                          ${item.isCustomPack && item.flavours ? `<p style="font-size: 0.75rem; color: var(--leaf-green); font-weight: 700">${escapeHtml(item.flavours)}</p>` : ''}
                          ${
                            item.isCustomPack && item.discountAmount > 0 && packOrig != null
                              ? `<p style="font-size: 0.73rem; color: var(--leaf-green); font-weight: 800">Original ₹${packOrig * item.quantity} · -₹${item.discountAmount * item.quantity} (${item.discountPercent}% off)</p>`
                              : ''
                          }
                        </div>
                        <span style="font-weight: 800; color: var(--dark-brown)">₹${item.price * item.quantity}</span>
                      </div>`;
                    })
                    .join('')}
                </div>

                <div class="summary-divider"></div>
                ${renderCartTotalsBreakdown({
                  subtotal: totals.subtotalBeforeAutoDiscount,
                  autoDiscountAmount: totals.autoDiscountAmount,
                  autoDiscountLabel: totals.autoDiscountLabel,
                  autoDiscountPercent: totals.autoDiscountPercent,
                  eligibleSubtotal: totals.eligibleSubtotal,
                  customPackSubtotal: totals.customPackSubtotal,
                  customPackSavings: totals.customPackSavings,
                  total: totals.finalPayableTotal,
                  remainingFor8: totals.remainingFor8,
                  remainingFor15: totals.remainingFor15,
                })}

                <p class="summary-note">
                  ${
                    totals.totalSavings > 0
                      ? `Includes ₹${totals.totalSavings} bundle savings · Demo checkout`
                      : 'Demo checkout — no real dispatch'
                  }
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
    `;

    const formEl = document.getElementById('checkout-form');
    formEl.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const name = e.target.name;
        checkoutState.form[name] = e.target.value;
        if (checkoutState.errors[name]) {
          delete checkoutState.errors[name];
          const errEl = e.target.parentElement.querySelector('.form-error');
          if (errEl) errEl.remove();
        }
      });
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const labels = {
        fullName: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        address: 'Delivery Address',
        city: 'City',
        pin: 'PIN Code',
      };
      const errs = {};
      Object.keys(labels).forEach((f) => {
        if (!checkoutState.form[f].trim()) errs[f] = `${labels[f]} is required.`;
      });
      if (checkoutState.form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutState.form.email.trim())) {
        errs.email = 'Enter a valid email address.';
      }
      if (checkoutState.form.pin && !/^\d{6}$/.test(checkoutState.form.pin.trim())) {
        errs.pin = 'PIN Code must be 6 digits.';
      }
      if (checkoutState.form.phone && !/^\+?[\d\s-]{7,15}$/.test(checkoutState.form.phone.trim())) {
        errs.phone = 'Enter a valid phone number.';
      }

      if (Object.keys(errs).length > 0) {
        checkoutState.errors = errs;
        renderCheckoutPage(app);
        return;
      }

      const freshTotals = calculateCartTotals(cart);
      const orderId = `UDL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder = {
        id: orderId,
        items: [...cart],
        subtotal: freshTotals.subtotalBeforeAutoDiscount,
        eligibleSubtotal: freshTotals.eligibleSubtotal,
        customPackSubtotal: freshTotals.customPackSubtotal,
        customPackSavings: freshTotals.customPackSavings,
        autoDiscountAmount: freshTotals.autoDiscountAmount,
        autoDiscountPercent: freshTotals.autoDiscountPercent,
        autoDiscountLabel: freshTotals.autoDiscountLabel,
        originalTotal: freshTotals.cartOriginalTotal,
        savings: freshTotals.totalSavings,
        total: freshTotals.finalPayableTotal,
        customer: {
          fullName: checkoutState.form.fullName.trim(),
          email: checkoutState.form.email.trim(),
          phone: checkoutState.form.phone.trim(),
          address: checkoutState.form.address.trim(),
          city: checkoutState.form.city.trim(),
          pin: checkoutState.form.pin.trim(),
        },
        placedAt: new Date().toISOString(),
      };

      try {
        const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
        localStorage.setItem(ORDERS_KEY, JSON.stringify([...existing, newOrder]));
      } catch {
        // Ignore storage error gracefully
      }

      clearCart();
      checkoutState.order = newOrder;
      checkoutState.form = { fullName: '', email: '', phone: '', address: '', city: '', pin: '' };
      checkoutState.errors = {};
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderCheckoutPage(app);
    });
  }

  // ── Page 7: About Us ──────────────────────────────────────
  function renderAboutPage(app) {
    const missionValues = [
      { icon: '💸', title: 'Accessible Pricing', desc: 'Designed from ₹55 to ₹130 so students and families can enjoy plant milk regularly.' },
      { icon: '🌱', title: '100% Dairy & Lactose-Free', desc: 'Every carton across all 11 flavours is plant-based and completely dairy-free.' },
      { icon: '🎨', title: 'Three Focused Series', desc: 'Classic everyday staples, Fruit smoothie blends, and Special cafe-style favourites.' },
      { icon: '📦', title: 'Custom Pack Flexibility', desc: 'Build a Pack of 3 or 6 tailored to your week and flavour preferences.' },
    ];

    app.innerHTML = `
      <main>
        <section class="about-hero">
          <div class="container about-hero__inner">
            <div class="about-hero__content">
              <span class="about-eyebrow">🌱 Our Mission</span>
              <h1 class="about-hero__headline">Better Than the Udders.<br />Milk Without the Moo!</h1>
              <p class="about-hero__sub">
                Making 100% dairy-free, lactose-free plant-based milk genuinely affordable, playful,
                and approachable for students, families, fitness enthusiasts, and everyday consumers.
              </p>
            </div>
            <div class="about-hero__visual">
              <div class="about-blob"><span class="about-blob__text" aria-hidden="true">🌱</span></div>
            </div>
          </div>
        </section>

        <section class="section about-mission">
          <div class="container">
            <div class="mission-grid">
              <div class="reveal-left">
                <p class="section-subtitle">Our Story</p>
                <h2 class="section-title">Plant-Based Milk Without the Luxury Price Tag</h2>
                <p class="about-copy">
                  Udderless began with a simple observation: dairy-free plant milks often feel either
                  overpriced or limited to plain basics. Students in hostels, budget-conscious households,
                  gym-goers, and curious food lovers deserved better choices at fair everyday prices.
                </p>
                <p class="about-copy">
                  Starting at just ₹55 and capped under ₹140 across our 500 ml range, Udderless offers 11 distinct
                  flavours across three dedicated series so everyone can enjoy plant-based milk in tea,
                  smoothies, desserts, or straight from a chilled glass.
                </p>
              </div>
              <div class="mission-values reveal-right">
                ${missionValues
                  .map(
                    (v) => `
                  <div class="value-pill">
                    <span aria-hidden="true">${v.icon}</span>
                    <div>
                      <strong>${escapeHtml(v.title)}</strong>
                      <p>${escapeHtml(v.desc)}</p>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>

        <section class="section about-series">
          <div class="container">
            <p class="section-subtitle reveal">Explore the Collection</p>
            <h2 class="section-title reveal" style="--stagger: 1">Classic, Fruit &amp; Special Series</h2>
            <div class="series-cards">
              ${SERIES_ABOUT_DATA.map(
                (s, i) => `
                <div class="series-card reveal" style="--ser-bg: ${s.color}; --ser-accent: ${s.accent}; --stagger: ${i + 1}">
                  <span class="series-card__icon" aria-hidden="true">${s.emoji}</span>
                  <h3>${escapeHtml(s.name)}</h3>
                  <p>${escapeHtml(s.desc)}</p>
                  <a href="#/shop?category=${encodeURIComponent(s.name.split(' ')[0])}" class="btn btn-outline btn-sm" style="margin-top: auto">
                    Shop ${escapeHtml(s.name.split(' ')[0])} →
                  </a>
                </div>`
              ).join('')}
            </div>
          </div>
        </section>

        <section class="section about-ethos">
          <div class="container about-ethos__inner">
            <div class="ethos-visual reveal-left">
              <div class="ethos-circle" aria-hidden="true">🌍</div>
            </div>
            <div class="reveal-right">
              <p class="section-subtitle">Brand Ethos</p>
              <h2 class="section-title">Eco-Conscious &amp; Plant-Forward</h2>
              <p class="about-copy">
                Udderless champions a mindful, plant-forward approach to everyday dairy alternatives.
                By focusing exclusively on plant-derived bases in clean, recyclable-style carton formats
                and thoughtfully portioned 500 ml and 1 L packs, we aim to reduce unnecessary waste while
                keeping everyday routines simple.
              </p>
              <p class="about-copy" style="margin-bottom: 0">
                We keep our promises honest and transparent — focusing on great flavour, dairy-free
                accessibility, and friendly design without exaggerated claims.
              </p>
            </div>
          </div>
        </section>

        <section class="section about-channels">
          <div class="container">
            <p class="section-subtitle reveal">Distribution Vision</p>
            <h2 class="section-title reveal" style="--stagger: 1">Where Udderless Fits Into Everyday Life</h2>
            <p class="section-desc reveal" style="--stagger: 2">
              Envisioned across retail, online quick-commerce, B2B spaces, and student communities.
            </p>
            <div class="channels-grid">
              ${CHANNELS.map(
                (c, i) => `
                <div class="channel-card reveal" style="--stagger: ${i + 1}">
                  <span class="channel-card__icon" aria-hidden="true">${c.icon}</span>
                  <h3>${escapeHtml(c.label)}</h3>
                  <p>${escapeHtml(c.desc)}</p>
                </div>`
              ).join('')}
            </div>
          </div>
        </section>

        ${renderTeamSection('about')}

        <section class="about-cta">
          <div class="container about-cta__inner">
            <h2>Ready to Taste Udderless?</h2>
            <p>Browse all 11 flavours or assemble your custom Pack of 3 or 6 today.</p>
            <div style="display: flex; gap: 14px; flex-wrap: wrap; justify-content: center">
              <a href="#/shop" class="btn btn-primary btn-lg">Shop All Products</a>
              <a href="#/build-your-pack" class="btn btn-outline btn-lg">Build Your Pack</a>
            </div>
          </div>
        </section>
      </main>
    `;
  }

  // ── Page 8: Contact Us ────────────────────────────────────
  function renderContactPage(app) {
    const { form, errors, submitted } = contactState;

    app.innerHTML = `
      <main>
        <section class="contact-header">
          <div class="container">
            <p class="section-subtitle">We’d Love to Hear From You</p>
            <h1 class="section-title">Contact Us</h1>
            <p class="section-desc" style="margin-bottom: 0">
              Have a question about our flavours, want to request a sample, or exploring campus &amp; café tie-ups? Send us a message.
            </p>
          </div>
        </section>

        <section class="section-sm">
          <div class="container contact-layout">
            <div class="contact-form-wrap">
              ${
                submitted
                  ? `
                <div class="contact-success">
                  <div class="contact-success__icon">✅</div>
                  <h2>Demo Inquiry Submitted!</h2>
                  <p>
                    Thank you, <strong>${escapeHtml(form.name)}</strong>! This is a demo confirmation — your inquiry under
                    <strong>${escapeHtml(form.subject)}</strong> has been recorded for <strong>${escapeHtml(form.email)}</strong>.
                  </p>
                  <button type="button" id="contact-reset-btn" class="btn btn-primary">Send Another Message</button>
                </div>`
                  : `
                <form id="contact-form" novalidate>
                  <h2 class="form-section-title">Send Us a Message (Demo Form)</h2>

                  <div class="form-row-two">
                    <div class="form-group">
                      <label for="contact-name">Your Name *</label>
                      <input id="contact-name" name="name" type="text" placeholder="Full name" value="${escapeHtml(form.name)}" />
                      ${errors.name ? `<p class="form-error">${escapeHtml(errors.name)}</p>` : ''}
                    </div>
                    <div class="form-group">
                      <label for="contact-email">Email Address *</label>
                      <input id="contact-email" name="email" type="email" placeholder="you@example.com" value="${escapeHtml(form.email)}" />
                      ${errors.email ? `<p class="form-error">${escapeHtml(errors.email)}</p>` : ''}
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="contact-subject">Subject *</label>
                    <select id="contact-subject" name="subject">
                      <option value="">Select a subject...</option>
                      ${CONTACT_SUBJECTS.map(
                        (s) =>
                          `<option value="${escapeHtml(s)}" ${form.subject === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
                      ).join('')}
                    </select>
                    ${errors.subject ? `<p class="form-error">${escapeHtml(errors.subject)}</p>` : ''}
                  </div>

                  <div class="form-group">
                    <label for="contact-message">Message *</label>
                    <textarea id="contact-message" name="message" rows="5" placeholder="Tell us what you are looking for...">${escapeHtml(form.message)}</textarea>
                    ${errors.message ? `<p class="form-error">${escapeHtml(errors.message)}</p>` : ''}
                  </div>

                  <button type="submit" class="btn btn-primary btn-lg" style="width: 100%">Send Demo Message →</button>
                </form>`
              }
            </div>

            <aside class="contact-sidebar">
              <div class="contact-info-card">
                <h3>Get In Touch</h3>
                <div class="contact-info-items">
                  <div class="contact-info-item">
                    <span class="ci-icon" aria-hidden="true">📧</span>
                    <div>
                      <p class="ci-label">Email</p>
                      <a href="mailto:hello@udderlesssite.com">hello@udderlesssite.com</a>
                    </div>
                  </div>
                  <div class="contact-info-item">
                    <span class="ci-icon" aria-hidden="true">📞</span>
                    <div>
                      <p class="ci-label">Phone</p>
                      <a href="tel:+1234567890">+123-456-7890</a>
                    </div>
                  </div>
                  <div class="contact-info-item">
                    <span class="ci-icon" aria-hidden="true">📱</span>
                    <div>
                      <p class="ci-label">Social</p>
                      <span>@udderless</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="contact-faq-card">
                <h3>Support &amp; Sample Inquiries</h3>
                <div class="faq-list">
                  ${CONTACT_FAQS.map(
                    (f) => `
                    <div class="faq-item">
                      <strong>${escapeHtml(f.q)}</strong>
                      <p>${escapeHtml(f.a)}</p>
                    </div>`
                  ).join('')}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    `;

    if (submitted) {
      document.getElementById('contact-reset-btn').addEventListener('click', () => {
        contactState.submitted = false;
        contactState.form = { name: '', email: '', subject: '', message: '' };
        contactState.errors = {};
        renderContactPage(app);
      });
      return;
    }

    const formEl = document.getElementById('contact-form');
    formEl.querySelectorAll('input, select, textarea').forEach((field) => {
      const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, (e) => {
        const key = e.target.name;
        contactState.form[key] = e.target.value;
        if (contactState.errors[key]) {
          delete contactState.errors[key];
          const errEl = e.target.parentElement.querySelector('.form-error');
          if (errEl) errEl.remove();
        }
      });
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const errs = {};
      if (!contactState.form.name.trim()) errs.name = 'Name is required.';
      if (!contactState.form.email.trim()) errs.email = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactState.form.email.trim())) {
        errs.email = 'Enter a valid email address.';
      }
      if (!contactState.form.subject.trim()) errs.subject = 'Please select a subject.';
      if (!contactState.form.message.trim()) errs.message = 'Message is required.';

      if (Object.keys(errs).length > 0) {
        contactState.errors = errs;
        renderContactPage(app);
        return;
      }

      contactState.submitted = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderContactPage(app);
    });
  }

  /* ============================================================
     7. HASH ROUTER & BOOTSTRAP
     ============================================================ */
  function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart, queryPart = ''] = raw.split('?');
    const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    return { path, query: new URLSearchParams(queryPart) };
  }

  function renderCurrentRoute() {
    const app = document.getElementById('app');
    if (!app) return;

    const { path, query } = parseHash();
    closeMobileMenu();
    cleanupHeroParallax();

    if (path !== '/checkout') checkoutState.order = null;
    if (path !== '/contact') contactState.submitted = false;

    updateActiveNav(path);
    updateCartBadge();

    // Replay smooth route entrance transition
    app.classList.remove('page-enter');
    void app.offsetWidth;
    app.classList.add('page-enter');

    if (path === '/') {
      renderHomePage(app);
    } else if (path === '/shop') {
      renderShopPage(app, query);
    } else if (path.startsWith('/product/')) {
      renderProductDetailsPage(app, path.slice('/product/'.length));
    } else if (path === '/build-your-pack') {
      renderBuildYourPackPage(app);
    } else if (path === '/cart') {
      renderCartPage(app);
    } else if (path === '/checkout') {
      renderCheckoutPage(app);
    } else if (path === '/about') {
      renderAboutPage(app);
    } else if (path === '/contact') {
      renderContactPage(app);
    } else {
      window.location.hash = '#/';
      return;
    }

    window.scrollTo(0, 0);
    setupRevealAnimations();
  }

  function initApp() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (navbar) navbar.classList.toggle('navbar--scrolled', window.scrollY > 20);
    }, { passive: true });

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburgerBtn && mobileMenu) {
      hamburgerBtn.addEventListener('click', () => {
        const isOpen = !mobileMenu.hidden;
        mobileMenu.hidden = isOpen;
        hamburgerBtn.classList.toggle('open', !isOpen);
        hamburgerBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    // Delegated quick Add-to-Cart listener for product cards on Home / Shop / Related
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        e.preventDefault();
        const product = getById(addBtn.getAttribute('data-add-id'));
        if (product) {
          addItemToCart(product, 1, '500 ml');
          showToast(`${product.name} added to cart!`, 'success');
        }
        return;
      }

      if (e.target.closest('[data-nav-close]')) {
        closeMobileMenu();
      }
    });

    window.addEventListener('hashchange', renderCurrentRoute);
    renderCurrentRoute();
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
