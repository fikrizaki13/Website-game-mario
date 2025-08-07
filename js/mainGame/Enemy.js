function Enemy() {
  var gameUI = GameUI.getInstance();

  var tickCounter = 0; //for animating enemy
  var maxTick = 10; //max number for ticks to show enemy sprite

  var element = new Image();
  element.src = 'images/enemies.png';

  this.x;
  this.y;
  this.velX = 1;
  this.velY = 0;
  this.grounded = false;
  this.type;
  this.state;

  this.sX;
  this.sY = 0;
  this.width = 32;
  this.height = 32;

  this.frame = 0;

  var that = this;

  this.goomba = function() {
    this.type = 20;
    that.sX = 0;
  };

  this.draw = function() {
    that.sX = that.width * that.frame;
    gameUI.draw(element, that.sX, that.sY, that.width, that.height, that.x, that.y, that.width, that.height);
  };

  this.update = function() {
    var gravity = 0.2;

    if (that.grounded) {
      that.velY = 0;
    }

    if (that.state == 'dead') {
      that.frame = 2; //squashed goomba

      tickCounter++;
      if (tickCounter >= 60) {
        that.frame = 4;
      }
    } else if (that.state == 'deadFromBullet') {
      //falling goomba
      that.frame = 3;
      that.velY += gravity;
      that.y += that.velY;
    } else {
      //only animate when not dead
      that.velY += gravity;
      that.x += that.velX;
      that.y += that.velY;

      //for animating
      tickCounter += 1;

      if (tickCounter > maxTick) {
        tickCounter = 0;
        if (that.frame == 0) {
          that.frame = 1;
        } else {
          that.frame = 0;
          function Koopa(x, y) {
            var gameUI = GameUI.getInstance();
          
            this.x = x;
            this.y = y;
            this.width = 32;
            this.height = 40;
            this.speed = 1;
            this.direction = -1; // -1 ke kiri, 1 ke kanan
          
            var sprite = new Image();
            sprite.src = "images/koopa.png";
          
            this.update = function() {
              // Gerak otomatis ke kiri/kanan
              this.x += this.speed * this.direction;
          
              // Cek tabrakan dengan dinding
              if (this.x <= 0 || this.x + this.width >= gameUI.getWidth()) {
                this.direction *= -1; // balik arah
              }
            };
          
            this.draw = function() {
              gameUI.draw(sprite, 0, 0, this.width, this.height, this.x, this.y, this.width, this.height);
            };
          
            this.getBounds = function() {
              return { x: this.x, y: this.y, width: this.width, height: this.height };
            };
          }
          
        }
      }
    }
  };
}
