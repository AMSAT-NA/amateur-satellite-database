import { mount } from 'svelte';

import Table from './components/Table.svelte';

const url =
  'https://raw.githubusercontent.com/palewire/amateur-satellite-database/main/data/amsat-all-frequencies.json';

fetch(url)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    return response.json();
  })
  .then((data) => {
    mount(Table, {
      target: document.getElementById('table-container'),
      props: {
        data: data.sort(function (a, b) {
          if (a.satellite < b.satellite) {
            return -1;
          }
          if (a.satellite > b.satellite) {
            return 1;
          }
          return 0;
        }),
      },
    });
  });
