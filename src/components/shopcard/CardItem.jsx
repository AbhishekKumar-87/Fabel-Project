import jeans1 from '../../newAsset/shopcart/jeans1.webp'
import jeans2 from '../../newAsset/shopcart/jeans2.webp'
import jeans3 from '../../newAsset/shopcart/jeans3.webp'
import jeans4 from '../../newAsset/shopcart/jeans4.webp'
import jeans5 from '../../newAsset/shopcart/jeans5.webp'
import jeans6 from '../../newAsset/shopcart/jeans6.webp'
import clothes1 from '../../newAsset/shopcart/clothes1.webp'
import clothes2 from '../../newAsset/shopcart/clothes2.webp'
import clothes3 from '../../newAsset/shopcart/clothes3.webp'
import clothes4 from '../../newAsset/shopcart/clothes4.webp'
import clothes5 from '../../newAsset/shopcart/clothes5.webp'
import clothes6 from '../../newAsset/shopcart/clothes6.webp'
import clothes7 from '../../newAsset/shopcart/clothes7.webp'
import headphone1 from '../../newAsset/shopcart/headphone1.webp'
import headphone2 from '../../newAsset/shopcart/headphone2.webp'
import headphone3 from '../../newAsset/shopcart/headphone3.webp'
import headphone4 from '../../newAsset/shopcart/headphone4.webp'
import headphone5 from '../../newAsset/shopcart/hadphone5.webp'
import laptop1 from '../../newAsset/shopcart/laptop1.webp'
import laptop2 from '../../newAsset/shopcart/laptop2.webp'
import laptop3 from '../../newAsset/shopcart/laptop3.webp'
import laptop4 from '../../newAsset/shopcart/laptop4.webp'
import laptop5 from '../../newAsset/shopcart/laptop5.webp'
import mobile1 from '../../newAsset/shopcart/mobile1.webp'
import mobile2 from '../../newAsset/shopcart/mobile2.webp'
import mobile3 from '../../newAsset/shopcart/mobile3.webp'
import mobile4 from '../../newAsset/shopcart/mobile4.webp'
import mobile5 from '../../newAsset/shopcart/mobile5.webp'
import mobile6 from '../../newAsset/shopcart/mobile6.webp'
import mobile7 from '../../newAsset/shopcart/mobile7.webp'
import mobile8 from '../../newAsset/shopcart/mobile8.webp'
import shirt1 from '../../newAsset/shopcart/shirt1.webp'
import shirt2 from '../../newAsset/shopcart/shirt2.webp'
import shirt3 from '../../newAsset/shopcart/shirt3.webp'
import shirt4 from '../../newAsset/shopcart/shirt4.webp'
import shirt5 from '../../newAsset/shopcart/shirt5.webp'
import shirt6 from '../../newAsset/shopcart/shirt6.webp'
import shirt7 from '../../newAsset/shopcart/shirt7.webp'
import shirt8 from '../../newAsset/shopcart/shirt8.webp'


const allImageInfo = [

    {
        id:1,
        qty:1,
        brandName:'WROGN',
        name:'Men blue jeans',
        catagory:'jeans',
        img:jeans1,
        price:1299,
        color:'blue',
    },
    {
        id:2,
        qty:1,
        brandName:'Pepe jeans',
        name:'Straight Fit Jeans',
        catagory:'jeans',
        price:1099,
        img:jeans2,
        color:'black',
    },
    {
        id:3,
        qty:1,
        brandName:'BEWEKOOF',
        name:'Straight Fit Jeans',
        catagory:'jeans',
        img:jeans3,
        color:'blue',
        price:1699
    },
    {
        id:4,
        qty:1,
        brandName:"LEVE's",
        name:'Relaxed Fit',
        catagory:'jeans',
        img:jeans4,
        color:'black',
        price:1649
    },
    {
        id:5,
        qty:1,
        brandName:'HIGHLANDER',
        name:'Light Blue Straight',
        catagory:'jeans',
        img:jeans5,
        color:'black',
        price:1399
    },
    {
        id:6,
        qty:1,
        brandName:'URBAN',
        name:'Loose Fit',
        catagory:'jeans',
        img:jeans6,
        color: 'light blue',
        price:1299
    },
    {
        id:7,
        qty:1,
        brandName:'MOJAMEDI',
        name:'Regular Fit',
        catagory:'clothes',
        img:clothes2,
        color:'brown',
        price:1099
    },
    {
        id:8,
        qty:1,
        brandName:'MOJAMEDI',
        name:'Straight Fit',
        catagory:'clothes',
        img:clothes1,
        color:'Yellow',
        price:1199
    },
    {
        id:9,
        qty:1,
        brandName:'MD CLOTHES',
        name:'Printed Shirt',
        catagory:'clothes',
        img:clothes3,
        color:'gray ',
        price:1099
    },
    {
        id:10,
        qty:1,
        brandName:'MOJAMEDI',
        name:'Stylis Fit',
        catagory:'clothes',
        img:clothes4,
        color:'black',
        price:1199
    },
    {
        id:11,
        qty:1,
        brandName:'FOAES',
        name:'Color block Round',
        catagory:'clothes',
        img:clothes5,
        color:'red',
        price:1199
    },
    {
        id:12,
        qty:1,
        brandName:'MOJAMEDI',
        name:'Best For Men',
        catagory:'clothes',
        img:clothes6,
        color:'dusty',
        price:1499
    },
    {
        id:39,
        qty:1,
        brandName:'HNM',
        name:'Premium Black',
        catagory:'clothes',
        img:clothes7,
        color:'black',
        price:3399
    },
    {
        id:13,
        qty:1,
        brandName:'JBL',
        name:'JBL Wireless Headphone',
        catagory:'headphone',
        img:headphone1,
        color:'black',
        price:2999
    },
    {
        id:14,
        qty:1,
        brandName:'OnePlus',
        name:'Oneplus Buds 3',
        catagory:'headphone',
        img:headphone2,
         color:'black',
        price:5999
    },
    {
        id:15,
        qty:1,
        brandName:'JBL',
        name:'JBL blue Wireless Headphone',
        catagory:'headphone',
        img:headphone3,
         color:'blue',
        price:4999
    },
    {
        id:16,
        qty:1,
        brandName:'K712',
        name:'K712 PRO Headphone',
        catagory:'headphone',
        img:headphone4,
         color:'black',
        price:12999
    },
    {
        id:17,
        qty:1,
        brandName:'Sony',
        name:'Sony Wireless Headphone',
        catagory:'headphone',
        img:headphone5,
         color:'black',
        price:15999
    },
    {
        id:18,
        qty:1,
        brandName:'Lenovo',
        name:'Lenovo IdeaPad Slim 3',
        catagory:'laptop',
        img:laptop1,
         color:'silver',
        price:39999
    },
    {
        id:19,
        qty:1,
        brandName:'Lenovo',
        name:'Lenovo LOQ',
        catagory:'laptop',
        img:laptop2,
        color:'silver',
        price:59999
    },
    {
        id:20,
        qty:1,
        brandName:'Acer',
        name:'Acer Nitro',
        catagory:'laptop',
        color:'white',
        img:laptop3,
        price:39999
    },
    {
        id:21,
        qty:1,
        brandName:'HP',
        name:'HP Victus',
        catagory:'laptop',
        img:laptop4,
        color:'silver',
        price:79999
    },
    {
        id:22,
        qty:1,
        brandName:'Apple',
        name:'Macbook Air M4',
        catagory:'laptop',
        color:'silver',
        img:laptop5,
        price:89999
    },
    {
        id:23,
        qty:1,
        brandName:'Google',
        name:'Google Pixel 2 Pro',
        catagory:'mobile',
        img:mobile1,
        color:'beige',
        price:41000
    },
    
    {
        id:24,
        qty:1,
        brandName:'Motrola',
        name:'Motrola Edge 60 pro',
        catagory:'mobile',
        img:mobile2,
        color:'olive',
        price:21000
    },
    
    {
        id:25,
        qty:1,
        brandName:'Nothing',
        name:'Nothing Phone 3a',
        catagory:'mobile',
        img:mobile3,
        color:'silver',
        price:59000
    },
    
    {
        id:26,
        qty:1,
        brandName:'Vivo',
        name:'Vivo T4 Pro',
        catagory:'mobile',
        img:mobile4,
        color:'dusty',
        price:41000
    },
    
    {
        id:27,
        qty:1,
        brandName:'Google',
        name:'Google Pixel 2a',
        catagory:'mobile',
        color:'light purple',
        img:mobile5,
        price:39000
    },
    
    {
        id:28,
        qty:1,
        brandName:'Vivo',
        name:'Vivo X200 pro',
        catagory:'mobile',
        img:mobile6,
        color:'black',
        price:81000
    },
    
    {
        id:29,
        qty:1,
        brandName:'Apple',
        name:'Iphone 16 pro',
        catagory:'mobile',
        img:mobile7,
        color:'light purple',
        price:61000
    },
    
    {
        id:30,
        qty:1,
        brandName:'Apple',
        name:'Iphone 16 pro',
        catagory:'mobile',
        img:mobile8,
        color:'white',
        price:41000
    },
    
    {
        id:31,
        qty:1,
        brandName:'Zara',
        name:'Checked shirt',
        catagory:'shirt',
        img:shirt1,
        color:'beige',
        price:3000
    },
    {
        id:32,
        qty:1,
        brandName:'BEWEKOOF',
        name:'Relaxed Fit Sphare',
        catagory:'shirt',
        img:shirt2,
        color:'biege',
        price:2500
    },
    {
        id:33,
        qty:1,
        brandName:'HKV FAISHON',
        name:'Regular Fit Solid',
        catagory:'shirt',
        img:shirt3,
        color:'beigh',
        price:2100
    },
    {
        id:34,
        qty:1,
        brandName:'JACKBELLA',
        name:'Denim Shirt',
        catagory:'shirt',
        img:shirt4,
        color:'blue',
        price:3100
    },
    {
        id:35,
        qty:1,
        brandName:'HNM',
        name:'Slim Fit Solid',
        catagory:'shirt',
        img:shirt5,
        color:'pink',
        price:3500
    },
    {
        id:36,
        qty:1,
        brandName:'Zara',
        name:'Premium Solid Sphare',
        catagory:'shirt',
        img:shirt6,
        color:'olive green',
        price:3600
    },
    {
        id:37,
        qty:1,
        brandName:'HNM',
        name:' Solid BLack',
        catagory:'shirt',
        img:shirt7,
        color:'black',
        price:4600
    },
    {
        id:38,
        qty:1,
        brandName:'Zara',
        name:'Premiu Denim Sphare',
        catagory:'shirt',
        color:'beige',
        img:shirt8,
        price:5600
    },
]

export default allImageInfo