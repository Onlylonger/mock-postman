import { expect, test } from "vitest";
import { parse, URL, format } from "node:url";
import { flatten } from "lodash";

// export const formatUrlByParameterGroup = (url, parameterGroup) => {
//   const oldUrlObj = parse(url);
//   const queryParams = parameterGroup?.parameters?.query || [];
//   const queryString = flatten(
//     queryParams
//       .filter((q) => q.enable)
//       .map((q) => {
//         if (Array.isArray(q.value)) {
//           return q.value.map(
//             (v) =>
//               `${q.name ?? ""}${typeof v === "string" ? "=" : ""}${v ?? ""}`
//           );
//         }

//         return `${q.name ?? ""}${typeof q.value === "string" ? "=" : ""}${
//           q.value ?? ""
//         }`;
//       })
//   ).join("&");
//   oldUrlObj.search = queryString ? `?${queryString}` : "";
//   return format(oldUrlObj)
//     .replace(/%7B/g, "{")
//     .replace(/%7D/g, "}")
//     .replace(/:\/\/\//, "://"); // fix: http://{EIP服务器IP:Port}/ 解析出 http:///{EIP服务器IP:Port}/
// };

export const formatUrlByParameterGroupV2 = (url, parameterGroup) => {
  const queryParams = parameterGroup?.parameters?.query || [];
  const queryString =
    flatten(
      queryParams
        .filter((q) => q.enable)
        .map((q) => {
          if (Array.isArray(q.value)) {
            return q.value.map(
              (v) =>
                `${q.name ?? ""}${typeof v === "string" ? "=" : ""}${v ?? ""}`
            );
          }

          return `${q.name ?? ""}${typeof q.value === "string" ? "=" : ""}${
            q.value ?? ""
          }`;
        })
    ).join("&") ?? "";

  // try {
  //   const oldUrlObj = new URL(url);
  //   oldUrlObj.search = queryString;
  //   return oldUrlObj.toString().replace(/%7B/g, "{").replace(/%7D/g, "}");
  // } catch (_) {
  //   const [urlWithoutSearchParams] = url.split("?");
  //   if (queryString) {
  //     return `${urlWithoutSearchParams}?${queryString}`;
  //   }
  //   return urlWithoutSearchParams;
  // }
  const [urlWithoutSearchParams] = url.split("?");
  if (queryString) {
    return `${urlWithoutSearchParams}?${queryString}`;
  }
  return urlWithoutSearchParams;
};

const cases = [
  {
    url: "http://test-{{trunkcode}}.xxx.com/",
  },
  {
    url: "http://test/{{trunkcode}}.xxx.com/",
  },
  {
    url: "http://test/{{3.3.3.3:11}}.xxx.com/",
  },
  {
    url: "http://name-{3.3.3.3:11}",
  },
  {
    url: "http://{3.3.3.3:11}",
  },
  {
    url: "http://{{3.3.3.3:11}}",
  },
];

cases.forEach((item) => {
  test(`${item.url}`, () => {
    expect(formatUrlByParameterGroupV2(item.url)).toBe(item.url);
  });
});

// console.log(parse("http://test/{{trunkcode}}.xxx.com/"));
