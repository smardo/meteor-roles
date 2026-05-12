"use strict";


////////////////////////////////////////////////////////////////////
// Startup Fixtures for Secrets
//

Meteor.startup(async function () {

  createSecrets()

});


async function createSecrets () {
  var secrets
 
  if ((await Meteor.secrets.find().fetchAsync()).length === 0) {
    console.log('Creating secrets: ');

    secrets = [
      {secret:"ec2 password: apple2"},
      {secret:"domain registration pw: apple3"}
    ]

    _.each(secrets, function (secret) {
      console.log(secret)

      Meteor.secrets.insert(secret);
    })
  }
}
