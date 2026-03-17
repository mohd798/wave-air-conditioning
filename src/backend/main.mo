import Set "mo:core/Set";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  let admins = Set.singleton(Principal.fromText("2vxsx-fae"));

  type Submission = {
    name : Text;
    phone : Text;
    serviceType : Text;
    message : Text;
  };

  let submissions = List.empty<Submission>();

  public shared ({ caller }) func submit(name : Text, phone : Text, serviceType : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      phone;
      serviceType;
      message;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    assertCallerIsAdmin(caller);
    submissions.toArray();
  };

  func assertCallerIsAdmin(caller : Principal) {
    if (not admins.contains(caller)) {
      Runtime.trap("You are not allowed to view admin data of this webpage.");
    };
  };
};
