import { fetchDetails } from './login.js';

const empData = [];


function prepareData() {
    for (let i=0; i < 5; i++) {
        console.log('emp created for '+ i);
        empData.push('emp_' + i);
    }
}
prepareData();
const details = fetchDetails();
console.log('here are the details of random people', details);
