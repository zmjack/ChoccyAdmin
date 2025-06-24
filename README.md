# ChoccyAdmin

## Overview

Powerful **full-stack web framework**.

It uses a **front-end and back-end separation architecture**.

- **Back-end** use **.NET**
- **Frontend** use **React + TypeScript + Vite**

It is worth pointing out that this framework can analyze the backend code structure and generate corresponding frontend calling code.

```mermaid
graph LR
NetAem[.Net Assembly]
Controllers[Controllers]
Models["Classes or Structs
whic API used"]
TsFetchCalls["TypeScript
fetch calls"]
ReactRoutes["TypeScript
React Routes"]
TsInterfaces["TypeScript
interfaces"]
NetAem --> |include| Controllers
Controllers --> |Generate| TsFetchCalls
Controllers --> |Generate| ReactRoutes
NetAem --> |include| Models
Models --> |Generate| TsInterfaces
style ReactRoutes fill:skyblue
style TsInterfaces fill:skyblue
style TsFetchCalls fill:skyblue
```

<br/>

## The progress of the development

**Designing and developing**.

We have several very important libraries that need improvement:

| Library                                                   | Description                                                 | Status                                                       |
| --------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| [LinqSharp](https://www.nuget.org/packages/LinqSharp)     | Powerful data query capabilities.                           | ![Stable](https://img.shields.io/badge/Stable-00a400)        |
| [TypeSharp](https://www.nuget.org/packages/TypeSharp)     | TypeScript code generator.                                  | ![Prerelease](https://img.shields.io/badge/Prerelease-3578e5) |
| [Spread](https://www.nuget.org/packages/Spread)           | Spreadsheet Creation Tool.                                  | ![Prerelease](https://img.shields.io/badge/Prerelease-3578e5) |
| [ExcelSharp](https://www.nuget.org/packages/ExcelSharp)   | Spreadsheet backend generation library based on **Spread**. | ![Developing](https://img.shields.io/badge/Developing-9e9e9e) |
| [EChartSharp](https://www.nuget.org/packages/EChartSharp) | ECharts option generation library.                          | ![Developing](https://img.shields.io/badge/Developing-9e9e9e) |

<br/>

## Questions

### Why NOT OpenAPI ?

OpenAPI's code generation for generics is pretty bad.

**If we use generics in C#, then the corresponding front-end interface should also be generic.**

For example, there is a C# code:

```c#
// C# code
public class Result<T>
{
    public T Model { get; set; }
}
```

**OpenAPI** generates the following types separately according to the target type of the generic:

```typescript
// TypeScript code
// translate from Result<string>
interface ResultString {
    model?: string;
}
// translate from Result<int>
interface ResultNumber {
    model?: number;
}
```

This will prevent us from using the generic pattern to create functions.

```typescript
// We could have written code like this
function print<T>(result: Result<T>) { }
// However, we had to write code like this
function print<T>(result: ResultString | ResultNumber) { }
```

Imp

It would be better if the generic definition could be generated just like this:

```typescript
// TypeScript code
interface Result<T> {
    model?: T;
}
```

Would it be better if there was more information?

Such as the **inheritance** chains, or some fields are **required**?

```c#
// C# code
public interface IResult<T>
{
    T Model { get; set; }
}
public class Result<T> : IResult<T>
{
    public required T Model { get; set; }
}
```

The TypeScript code we want to get is

```typescript
interface IResult<T> {
    model?: T;
}
interface Result<T> extends IResult<T> {
    model: T | undefined;
}
```

**OpenAPI** doesn’t seem to make this all good, it’s just a general standard.

If we want to improve it, we have to create a new library that is fully compatible with **.NET**.

So, now we have **TypeSharp** to make this possible.