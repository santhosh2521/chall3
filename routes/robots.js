var express = require('express');
var router = express.Router();
var path = require('path')

router.get('/', function(req, res, next) {
  res.send("<body style=\"background-color:black\"><p style=\"color:white\">User-agent:*</p><p style=\"color:white\">disallow: /password_c5bb139302cb77f35a235887d199aa40edc995bd</p></body>")
});

module.exports = router;