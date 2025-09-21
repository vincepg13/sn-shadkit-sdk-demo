import { useState } from "react";
import { SnRow } from "sn-shadcn-kit/table";
import { SnUserCard, SnGroupWrapper } from "sn-shadcn-kit/user";
import { SnRecordPickerItem, SnRecordPicker } from "sn-shadcn-kit/standalone";
// import { SnRow, SnRecordPickerItem, SnRecordPicker, SnUserCard, SnGroupWrapper } from "sn-shadcn-kit";

function getImLink(member: SnRow, key: string) {
  const email = member?.[key]?.value;
  return email ? `https://teams.microsoft.com/l/chat/0/0?users=${email}` : "";
}

export function UserPage() {
  const [user, setUser] = useState<SnRecordPickerItem[]>([]);
  const [group, setGroup] = useState<SnRecordPickerItem | null>(null);

  console.log("Selected group: ", group);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto max-w-[900px]">
      <div className=" flex flex-col gap-4">
        <SnRecordPicker
          table="sys_user"
          fields={["name", "email"]}
          metaFields={["title", "photo", "avatar", "mobile_phone"]}
          query="active=true^nameISNOTEMPTY^emailISNOTEMPTY"
          value={user}
          multiple={true}
          onChange={(record) => setUser(record as SnRecordPickerItem[])}
          placeholder="Select user(s) to view their card(s)..."
        ></SnRecordPicker>
        {!!user.length &&
          user.map(
            (s) =>
              s?.meta && (
                <div>
                  <SnUserCard
                    key={s.value}
                    name={s.meta!.name.display_value}
                    im={`https://teams.microsoft.com/l/chat/0/0?users=${s.meta.email.value}`}
                    email={s.meta.email.value}
                    phone={s.meta.mobile_phone.value}
                    image={`/${s.meta.avatar.display_value || s.meta.photo.display_value}`}
                    primaryInfo={s.meta.title.display_value}
                  ></SnUserCard>
                </div>
              )
          )}
      </div>
      <div>
        <div className="max-w-[400px] flex flex-col gap-4">
          <SnRecordPicker
            table="sys_user_group"
            fields={["name", "description"]}
            query="active=true^u_display_nameISNOTEMPTY"
            value={group}
            onChange={(record) => setGroup(record as SnRecordPickerItem)}
            placeholder="Select a group to view its members..."
          ></SnRecordPicker>
          {group && (
            <div>
              <SnGroupWrapper guid={group.value} pageSize={5} getImLink={getImLink}></SnGroupWrapper>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
