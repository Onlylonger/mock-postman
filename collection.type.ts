type Item = {
  id: string;
  name: string;
  description: string;
  request:
    | string
    | {
        //
      };
  response: [];
};

type Collection = {
  information: {
    name: string;
    version: string;
    decription: string;
    schema: string;
  };
  item?: Item;
};
