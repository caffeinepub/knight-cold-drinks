import List "mo:core/List";
import Time "mo:core/Time";

actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let contactMessages = List.empty<ContactMessage>();

  public shared ({ caller }) func submitContact(name : Text, email : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(contactMessage);
  };

  public query ({ caller }) func listContacts() : async [ContactMessage] {
    contactMessages.toArray();
  };
};
