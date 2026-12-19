# Equipment Status PCF control

This field control displays the `cre1b_status` choice value on the
`cre1b_equipment` table as a colored status badge:

| Choice | Value | Color |
| --- | ---: | --- |
| Available | 311050000 | Green |
| On loan | 311050001 | Amber |
| Retired | 311050002 | Grey |

Empty or unrecognized values use a neutral style.

## Build

Install dependencies and build the control:

```shell
npm install
npm run build
```

## Bind in a model-driven app

PCF field controls are attached to a column through the app/form designer; the
manifest does not pin a control to a specific table or column. Import the
control into a solution, open the main form for the `cre1b_equipment` table,
select the `cre1b_status` column, and add the `Cre1b.EquipmentStatus` control
for the desired form factor. Save and publish the form.

## Package the solution

The `solution` folder contains an unmanaged solution project that references
the PCF project. Build it with:

```shell
dotnet build solution/solution.cdsproj
```

The resulting unmanaged ZIP is written under `solution/bin/Debug`.
