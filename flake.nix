{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.11";
    home-manager = {
      url = "github:nix-community/home-manager/release-26.11";
      inputs.nixpkgs.follows = "nixpkgs";
    };
    astal = {
      url = "github:aylur/astal";
      inputs.nixpkgs.follows = "nixpkgs";
    };
    ags = {
      url = "github:Aylur/ags/v3.1.2";
      inputs = {
        astal.follows = "astal";
        nixpkgs.follows = "nixpkgs";
      };
    };
    hushmic = {
      url = "github:Fovty/hushmic-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };
  outputs = {nixpkgs, ...} @ inputs: {
    nixosConfigurations = let
      system = "x86_64-linux";
      specialArguments = {
        inputs = inputs;
      };
    in {
      "TuxedoInfinityBook14Gen8" = nixpkgs.lib.nixosSystem {
        system = system;
        specialArgs = specialArguments;
        modules = [./nixos/machines/TuxedoInfinityBook14Gen8/system.nix];
      };
      "Workstation" = nixpkgs.lib.nixosSystem {
        system = system;
        specialArgs = specialArguments;
        modules = [./nixos/machines/Workstation/system.nix];
      };
    };
  };
}
