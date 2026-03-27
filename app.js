<!DOCTYPE html>
<html>
  <head>
    <title><%= title %></title>

    <link rel='stylesheet' href='/stylesheets/otherstyle.css' />
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css" integrity="sha384-Gn5384xqQ1aoWXA+058RXPxPg6fy4IWvTNh0E263XmFcJlSAwiGgFAW/dAiS6JXm" crossorigin="anonymous">
    <script src="https://code.jquery.com/jquery-3.2.1.slim.min.js" integrity="sha384-KJ3o2DKtIkvYIK3UENzmM7KCkRr/rE9/Qpg6aAZGJwFDMVNA/GpGFF93hXpG5KkN" crossorigin="anonymous"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.12.9/umd/popper.min.js" integrity="sha384-ApNbgh9B+Y1QKtv3Rn7W3mgPxhU9K/ScQsAP7hUibX39j7fakFPskvXusvfa0b4Q" crossorigin="anonymous"></script>
    <script src="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/js/bootstrap.min.js" integrity="sha384-JZR6Spejh4U02d8jOt6vLEHfe/JQGiRRSQQxSfFWpi1MquVdAyjUar5+76PVCmYl" crossorigin="anonymous"></script>
    
    <style>
      
      .navbar-brand img{
        height: 40px;
        margin-right: 10px;
      }

      .navbar-brand b{
        font-size: 1.5rem;
      }
      
      .navbar-nav .nav-item{
        margin-left: 40px;
      }

      .nav-item:hover{
        background-color: rgb(131, 131, 131);
      }

      .tradingview-widget-container{
        margin-top: 70px;
        margin-bottom: 20px;
      }

      @media (max-width: 768px){
        .navbar.fixed-top{
          position: sticky;
          top: 0;
          z-index: 1000;
        }
      }
    </style>
  </head>
  <body>    
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <a class="navbar-brand" href="/page1"><img src="/images/logo.png" alt="" style="height: 50px; height: 50px;"><b><%= title %></b></a>
      <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
    
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav mr-auto">
          
          <li class="nav-item" id="one">
            <a class="nav-link" href="/page1"><b>Products</b></a>
          </li>

          <li class="nav-item" id="three">
            <a class="nav-link" href="/page6"><b>App Wallet</b></a>
          </li>

          <li class="nav-item" id="two">
            <a class="nav-link" href="/page4"><b>About Us</b>  </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/page5"> <b>Find Us</b> </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/page7"> <b>Contact Us</b> </a>
          </li>


        </ul>
      </div>
    </nav>


    <div class="tradingview-widget-container" style="background-color: black;">
      <div class="tradingview-widget-container__widget" style="background-color: black;"></div>
      
      <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js" async>
      new TradingView.widget(
      {
      "symbols": [
        {
          "proName": "FX_IDC:EURUSD",
          "title": "EUR to USD"
        },
        {
          "proName": "BITSTAMP:BTCUSD",
          "title": "Bitcoin"
        },
        {
          "proName": "BITSTAMP:ETHUSD",
          "title": "Ethereum"
        },
        {
          "description": "",
          "proName": "CRYPTOCAP:DOGE"
        }
      ],
      "showSymbolLogo": true,
      "isTransparent": false,
      "displayMode": "adaptive",
      "colorTheme": "light",
      "locale": "en"
    });
      </script>
    </div>

  </body>

</html>


    
