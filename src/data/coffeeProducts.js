import arabica from '../images/arabica.jpg';
import darkRoast from '../images/dark-roast.jpg';
import ethiopian from '../images/ethiopian.jpg';
import espresso from '../images/espresso.jpg';



const coffeeProducts = [
    {
        id: 1,
        name: 'Classic Arabica',
        description: 'Smooth and balanced with subtle chocolate notes.',
        price: '$12.99',
        image: arabica
    },
    {
        id: 2,
        name: 'Dark Roast Blend',
        description: 'Bold and intense flavor with a smoky finish.',
        price: '$14.99',
        image: darkRoast
    },
    {
        id: 3,
        name: 'Ethiopian Light Roast',
        description: 'Bright acidity with fruity and floral aromas.',
        price: '$13.99',
        image: ethiopian
    },
    {
        id: 4,
        name: 'House Espresso',
        description: 'Rich crema and deep caramel sweetness.',
        price: '$15.99',
        image: espresso
    }
];

export default coffeeProducts;
