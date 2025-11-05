var list = document.querySelectorAll('.list');
        var item = document.querySelectorAll('.item');

        for(var i= 0; i<list.length;i++)
        {
            list[i].addEventListener('click', function (){
               for (var j = 0; j<list.length; j++){
                   list[j].classList.remove('active');
               }
               this.classList.add('active');

               var dataFilter = this.getAttribute('data-filter');
               for (var k = 0; k< item.length; k++)
               {
                   item[k].classList.remove('active');
                   item[k].classList.add('hide');
                    if (item[k].getAttribute('data-item') == dataFilter || dataFilter == "all")
                    {
                        item[k].classList.remove('hide');
                        item[k].classList.add('active');
                    }
               }
            });
        }