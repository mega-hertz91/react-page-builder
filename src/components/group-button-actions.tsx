import { ButtonGroup } from "./ui/button-group"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Button } from "./ui/button"
import { MoreHorizontalIcon, DeleteIcon, UserPenIcon } from "lucide-react"

type GroupButtonActionsProps = {
  children?: React.ReactNode
  remove: () => void
  update?: () => void
}

export const GroupButtonActions = ({ remove, update, children }: GroupButtonActionsProps) => {
  return (
    <div className="relative group">
      {children}
      <ButtonGroup className="absolute top-2 right-2">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" size="icon" aria-label="More Options" className="cursor-pointer"><MoreHorizontalIcon /></Button>} />
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={remove}>
                <DeleteIcon className="mr-2 h-4 w-4" />
                Remove
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => update && update()}>
                <UserPenIcon className="mr-2 h-4 w-4" />
                Update
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </div>
    )
}
