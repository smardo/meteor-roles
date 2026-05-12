"use strict";


////////////////////////////////////////////////////////////////////
// Startup Fixtures
//

Meteor.startup(async function () {

  createUsers()

});


async function createUsers () {
  var users

  if ((await Meteor.users.find().fetchAsync()).length === 0) {

    console.log('Creating users: ');

    users = [
      {name:"Normal User",email:"normal@example.com",roles:[]},
      {name:"View-Secrets User",email:"view@example.com",roles:['secrets']},
      {name:"Manage-Users User",email:"manage@example.com",roles:['manage-users']},
      {name:"Admin User",email:"admin@example.com",roles:['admin']}
    ];

    _.each(users, async function (userData) {
      var id
      
      console.log(userData);

      id = Accounts.createUser({
        email: userData.email,
        password: "apple1",
        profile: { name: userData.name }
      });

      // email verification
      await Meteor.users.updateAsync({_id: id},
                          {$set:{'emails.0.verified': true}});

      Roles.addUsersToRoles(id, userData.roles);
    
    });
  }
}
