import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; 


export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0

}, {
  id: '2',
  deliveryDays: 3,
  priceCents: 499
}, {
  id: '3',
  deliveryDays: 1,
  priceCents: 999
}];


export function getDeliveryOption(deliveryOptionsId) {

  let selectedDeliveryOption;
  
      deliveryOptions.forEach((option) => {
        if (option.id === deliveryOptionsId) {
          selectedDeliveryOption = option;

        }
      });

      return selectedDeliveryOption || deliveryOptions[0];
}


export function calculateDeliveryDate(selectedDeliveryOption) {
             
  //  const deliveryDate = today.add(selectedDeliveryOption.deliveryDays, 'days');
  
  const today = dayjs();
  let count = 0;
  let days = today;

  while (count < selectedDeliveryOption.deliveryDays) {

     days = days.add(1, 'days');

     if((days.format('dddd') !== 'Saturday' && days.format('dddd') !== 'Sunday')) {
      count++;
     }

     
  }
  return days.format('dddd, MMMM D');
}



















